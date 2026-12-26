/**
 * SkillSwap brand mark combining a rounded gradient badge
 * with a clean bi-directional exchange icon.
 */
export default function Logo({ className = '', light = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#6C4CEB] to-[#4F7DF3] shadow-[0_8px_20px_-6px_rgba(108,76,235,0.55)] ring-1 ring-white/25">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M4 8h13m0 0-3.5-3.5M17 8l-3.5 3.5M20 16H7m0 0 3.5-3.5M7 16l3.5 3.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={`font-display text-xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-slate-900'
        }`}
      >
        Skill<span className={light ? 'text-violet-300' : 'text-[#6C4CEB]'}>Swap</span>
      </span>
    </span>
  );
}
