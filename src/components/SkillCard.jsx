import { ArrowUpRight } from 'lucide-react';

export default function SkillCard({ skill, onLearnMore }) {
  const Icon = skill.icon;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6C4CEB]/30 hover:shadow-[0_20px_40px_-14px_rgba(108,76,235,0.18)]">
      {/* Subtle top accent bar revealed on hover */}
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${skill.accentBar} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        aria-hidden="true"
      />

      {/* Icon & Category Row */}
      <div className="mb-5 flex items-start justify-between gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${skill.iconBg}`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>

        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${skill.badgeClass}`}
        >
          {skill.category}
        </span>
      </div>

      {/* Title & Description */}
      <h3 className="mb-2 font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-[#6C4CEB]">
        {skill.name}
      </h3>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600">
        {skill.description}
      </p>

      {/* Action Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-500">
          {skill.duration}
        </span>
        <button
          type="button"
          onClick={() => onLearnMore(skill)}
          className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#6C4CEB] transition-all duration-200 hover:bg-[#6C4CEB] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6C4CEB] focus-visible:ring-offset-2 cursor-pointer"
        >
          <span>Learn More</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
