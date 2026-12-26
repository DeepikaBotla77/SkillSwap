import { useEffect } from 'react';
import { X, Clock, BarChart3, Users, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

export default function SkillModal({ skill, onClose, onRequestExchange }) {
  useEffect(() => {
    if (!skill) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [skill, onClose]);

  if (!skill) return null;

  const Icon = skill.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-scale-in relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200/80 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Header Strip */}
        <div className={`h-2 w-full bg-gradient-to-r ${skill.accentBar}`} aria-hidden="true" />

        <div className="p-6 sm:p-8">
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill details"
            className="absolute right-5 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header */}
          <div className="flex items-start gap-4 pr-10">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 ${skill.iconBg}`}
            >
              <Icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <span
                className={`mb-2 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${skill.badgeClass}`}
              >
                {skill.category}
              </span>
              <h2
                id="skill-modal-title"
                className="font-display text-2xl font-bold text-slate-900"
              >
                {skill.name}
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {skill.description}
          </p>

          {/* Quick Meta Stats */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#f8f7ff] p-3 text-center">
              <Clock className="mx-auto mb-1 h-4 w-4 text-[#6C4CEB]" />
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Typical Pace
              </p>
              <p className="mt-0.5 text-xs font-semibold text-slate-900 sm:text-sm">
                {skill.duration}
              </p>
            </div>
            <div className="rounded-2xl bg-[#f8f7ff] p-3 text-center">
              <BarChart3 className="mx-auto mb-1 h-4 w-4 text-[#6C4CEB]" />
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Level
              </p>
              <p className="mt-0.5 text-xs font-semibold text-slate-900 sm:text-sm">
                {skill.level}
              </p>
            </div>
            <div className="rounded-2xl bg-[#f8f7ff] p-3 text-center">
              <Users className="mx-auto mb-1 h-4 w-4 text-[#6C4CEB]" />
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Sample Interest
              </p>
              <p className="mt-0.5 text-xs font-semibold text-slate-900 sm:text-sm">
                {skill.learners} students
              </p>
            </div>
          </div>

          {/* What you'll explore */}
          <div className="mt-6">
            <h3 className="font-display text-sm font-semibold text-slate-900">
              What you can learn together
            </h3>
            <ul className="mt-3 space-y-2.5">
              {skill.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-2.5 text-sm text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6C4CEB]" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Exchange Tip */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-violet-200/70 bg-violet-50/70 p-4">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#6C4CEB]" />
            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
              <span className="font-semibold text-slate-900">Exchange tip: </span>
              {skill.exchangeTip}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestExchange(skill.name)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6C4CEB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(108,76,235,0.55)] transition-all hover:bg-[#5a38d9] cursor-pointer"
            >
              <span>Request This Skill</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
