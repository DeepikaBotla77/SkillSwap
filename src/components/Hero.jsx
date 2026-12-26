import { ArrowRight, Sparkles, Repeat2, Users } from 'lucide-react';
import heroIllustration from '../assets/hero-collaboration.jpg';
import { HERO_STATS } from '../data/skillsData.js';
import { useCountUp } from '../hooks/useCountUp.js';

function StatItem({ value, suffix, label }) {
  const { count, elementRef } = useCountUp(value, 950);

  return (
    <div ref={elementRef} className="flex flex-col">
      <span className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {count.toLocaleString()}
        <span className="text-[#6C4CEB]">{suffix}</span>
      </span>
      <span className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-hero-mesh relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-22 lg:pt-16 lg:pb-24"
    >
      {/* Subtle decorative dot pattern */}
      <div
        className="bg-subtle-dots pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="animate-fade-up text-center lg:col-span-6 lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6C4CEB]/20 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#6C4CEB] shadow-sm backdrop-blur-sm sm:text-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Peer-to-Peer Student Learning Community</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.14] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.1rem]">
              Learn Something New.{' '}
              <br />
              <span className="bg-gradient-to-r from-[#6C4CEB] via-[#7c5bf2] to-[#4F7DF3] bg-clip-text text-transparent">
                Teach What You Know.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
              Connect with talented students, exchange knowledge, and grow
              together. Your next skill is just one connection away.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start">
              <a
                href="#explore-skills"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6C4CEB] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(108,76,235,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5a38d9] hover:shadow-[0_16px_32px_-6px_rgba(108,76,235,0.62)] sm:w-auto sm:text-base"
              >
                <span>Explore Skills</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#share-skills"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6C4CEB]/40 hover:bg-violet-50 hover:text-[#6C4CEB] sm:w-auto sm:text-base"
              >
                <span>Share Your Skills</span>
              </a>
            </div>

            {/* Animated Statistics */}
            <div className="mt-10 border-t border-slate-200/80 pt-7">
              <div className="grid grid-cols-3 gap-4 sm:gap-8">
                {HERO_STATS.map((stat) => (
                  <StatItem
                    key={stat.label}
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                ))}
              </div>
              <p className="mt-3 text-[11px] text-slate-400">
                * Figures above are illustrative design figures for this platform preview.
              </p>
            </div>
          </div>

          {/* Right Illustration Column */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Ambient gradient glow behind illustration */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#6C4CEB]/18 via-violet-200/30 to-sky-300/25 blur-2xl"
                aria-hidden="true"
              />

              {/* Main Illustration Card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[#f8f7ff] p-2 shadow-[0_24px_60px_-20px_rgba(108,76,235,0.22)] ring-1 ring-slate-200/60">
                <img
                  src={heroIllustration}
                  alt="Students collaborating and exchanging creative and technical skills"
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                  loading="eager"
                />
              </div>

              {/* Floating badge top-left */}
              <div className="animate-float-slow absolute -left-2 top-5 hidden items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.14)] backdrop-blur-sm sm:flex lg:-left-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-[#6C4CEB]">
                  <Repeat2 className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">1:1 Skill Swap</p>
                  <p className="text-[11px] text-slate-500">Zero tuition fees</p>
                </div>
              </div>

              {/* Floating badge bottom-right */}
              <div className="animate-float-delayed absolute -right-2 bottom-5 hidden items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/95 px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.14)] backdrop-blur-sm sm:flex lg:-right-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                  <Users className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-xs font-bold text-slate-900">Active Peers</p>
                  <p className="text-[11px] text-slate-500">Learn together</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
