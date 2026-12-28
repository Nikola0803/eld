import logo from '../assets/fleet-sentry-logo-truck.png';

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <img
      src={logo}
      alt="Fleet Sentry"
      className={compact ? 'h-[65px] w-auto object-contain' : 'h-[79px] w-auto object-contain'}
    />
  );
}
