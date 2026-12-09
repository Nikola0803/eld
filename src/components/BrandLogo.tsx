import logo from '../assets/eld-sentry-logo-dark.png';

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      src={logo}
      alt="ELD Sentry Logistics"
      className={compact ? 'h-9 w-auto object-contain' : 'h-11 w-auto object-contain'}
    />
  );
}
