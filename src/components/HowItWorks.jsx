import { HOW_IT_WORKS_STEPS } from '../data/skillsData.js';

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#f8f7ff] py-20 sm:py-24"
    >
      {/* Ambient background blobs */}
      <div
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#6C4CEB]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6C4CEB] shadow-xs ring-1 ring-violet-100">
            How It Works
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Three simple steps to start growing
          </h2>
          <p className="mt-3 text-base text-slate-600">
            No complicated onboarding or course paywalls. Pick what you want to
            learn, share what you know, and grow with peers.
          </p>
        </div>

        {/* Three-Column Steps Grid */}
        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Connecting dashed line on desktop */}
          <div
            className="pointer-events-none absolute left-[18%] right-[18%] top-14 hidden border-t-2 border-dashed border-[#6C4CEB]/25 md:block"
            aria-hidden="true"
          />

          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative flex flex-col items-center rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-[0_8px_28px_-12px_rgba(108,76,235,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6C4CEB]/30 hover:shadow-[0_22px_42px_-16px_rgba(108,76,235,0.2)]"
              >
                {/* Step Number Pill */}
                <span
                  className={`absolute -top-3.5 inline-flex items-center rounded-full bg-gradient-to-r px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-md ${item.accent}`}
                >
                  Step {Number(item.step)}
                </span>

                {/* Icon Circle */}
                <div
                  className={`mt-2 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${item.softBg}`}
                >
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#6C4CEB]">
                  {item.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
