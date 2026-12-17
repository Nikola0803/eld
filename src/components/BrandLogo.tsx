export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  const iconSize = compact ? 'w-8 h-8' : 'w-10 h-10';
  const nameSize = compact ? 'text-sm' : 'text-base';
  const subSize = compact ? 'text-[9px]' : 'text-[10px]';

  return (
    <span className="flex items-center gap-2.5" aria-label="Sentry Logistics">
      <span
        className={`${iconSize} flex items-center justify-center rounded-lg bg-[#F97316]/15 border border-[#F97316]/40 shrink-0`}
      >
        <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 2L4 5v6c0 5 3.4 8.8 8 9.9 4.6-1.1 8-4.9 8-9.9V5l-8-3z"
            fill="#F97316"
          />
          <path
            d="M9 12.2l2 2 4-4.2"
            stroke="#0F172A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`text-white font-black tracking-wide ${nameSize}`}>SENTRY</span>
        <span className={`text-[#F97316] font-bold tracking-[0.2em] ${subSize}`}>LOGISTICS</span>
      </span>
    </span>
  );
}
