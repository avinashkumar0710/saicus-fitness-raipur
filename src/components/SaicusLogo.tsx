import {SAICUS_LOGO} from '../data/saicusData';

interface SaicusLogoProps {
  subtitle?: string;
  dark?: boolean;
}

export function SaicusLogo({subtitle, dark = false}: SaicusLogoProps) {
  return (
    <span className="inline-flex flex-col items-start text-left">
      <span
        className={
          dark
            ? 'inline-flex items-center'
            : 'inline-flex items-center bg-zinc-950 border border-zinc-800 px-2.5 py-1 rounded-md'
        }
      >
        <img
          src={SAICUS_LOGO}
          alt="Saicus Fitness"
          className={
            dark
              ? 'h-9 sm:h-10 w-auto object-contain'
              : 'h-7 w-auto object-contain'
          }
        />
      </span>
      {subtitle && (
        <span
          className={`text-[10px] font-mono font-semibold tracking-wider uppercase mt-1.5 ${
            dark ? 'text-zinc-300' : 'text-zinc-500'
          }`}
        >
          {subtitle}
        </span>
      )}
    </span>
  );
}
