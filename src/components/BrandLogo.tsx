import logo from '../assets/fleet-sentry-logo-white-orange.png';

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      src={logo}
      alt="Fleet Sentry Logistics"
      className={compact ? 'h-9 w-auto object-contain' : 'h-11 w-auto object-contain'}
    />
  );
}
