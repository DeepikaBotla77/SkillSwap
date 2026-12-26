import { Quote, Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/skillsData.js';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative bg-[#f8f7ff] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6C4CEB] shadow-xs ring-1 ring-violet-100">
            Sample Student Stories
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            How students grow together
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Illustrative sample testimonials showcasing the kind of peer-to-peer
            skill swaps SkillSwap is built to enable.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_8px_28px_-14px_rgba(108,76,235,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#6C4CEB]/25 hover:shadow-[0_20px_40px_-16px_rgba(108,76,235,0.2)]"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-violet-200" aria-hidden="true" />
              </div>

              <p className="flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                “{item.quote}”
              </p>

              <div className="mt-5 inline-flex w-fit items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-[#6C4CEB]">
                {item.swapSummary}
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white shadow-sm ${item.avatarGradient}`}
                  aria-hidden="true"
                >
                  {item.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Note: The testimonials above are fictional sample content created for demonstration purposes.
        </p>
      </div>
    </section>
  );
}
