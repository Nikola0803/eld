import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

declare global {
  interface Window {
    grecaptcha?: {
      render: (container: HTMLElement, params: { sitekey: string }) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
    };
  }
}

export interface CaptchaHandle {
  reset: () => void;
  getValue: () => string;
}

const SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;

const Captcha = forwardRef<CaptchaHandle>((_props, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);

  useEffect(() => {
    if (!SITE_KEY || !containerRef.current) return;

    let cancelled = false;
    const tryRender = () => {
      if (cancelled || !containerRef.current || widgetId.current !== null) return;
      if (window.grecaptcha?.render) {
        widgetId.current = window.grecaptcha.render(containerRef.current, { sitekey: SITE_KEY });
      } else {
        setTimeout(tryRender, 200);
      }
    };
    tryRender();

    return () => {
      cancelled = true;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
    },
    getValue: () => {
      if (widgetId.current === null || !window.grecaptcha) return '';
      return window.grecaptcha.getResponse(widgetId.current);
    },
  }));

  if (!SITE_KEY) return null;
  return <div ref={containerRef} />;
});

Captcha.displayName = 'Captcha';

export default Captcha;
