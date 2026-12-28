import logo from '../assets/fleet-sentry-logo-truck.png';

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      src={logo}
      alt="Fleet Sentry"
      className={compact ? 'h-14 w-auto object-contain' : 'h-16 w-auto object-contain'}
    />
  );
}
