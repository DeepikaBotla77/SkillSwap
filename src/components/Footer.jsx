import { Github, Linkedin, Twitter, Instagram, Mail, ArrowRight } from 'lucide-react';
import Logo from './Logo.jsx';

const PLATFORM_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Skills', href: '#explore-skills' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Share Your Skills', href: '#share-skills' },
];

const RESOURCE_LINKS = [
  { label: 'Sample Stories', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Start an Exchange', href: '#share-skills' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: '#footer', Icon: Github },
  { label: 'LinkedIn', href: '#footer', Icon: Linkedin },
  { label: 'Twitter / X', href: '#footer', Icon: Twitter },
  { label: 'Instagram', href: '#footer', Icon: Instagram },
];

export default function Footer({ onSocialClick }) {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-slate-950 text-slate-300">
      {/* Subtle top CTA ribbon */}
      <div className="border-b border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-12 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to teach what you know?
            </h2>
            <p className="mt-1.5 text-sm text-slate-400 sm:text-base">
              Submit your first peer-to-peer skill exchange request in under a minute.
            </p>
          </div>
          <a
            href="#share-skills"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#6C4CEB] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(108,76,235,0.6)] transition-all hover:-translate-y-0.5 hover:bg-[#7d5ff0]"
          >
            <span>Start Your Exchange</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <a href="#home" aria-label="SkillSwap Home">
              <Logo light />
            </a>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              A modern peer-to-peer skill exchange platform built for students to
              discover new abilities, share what they know, and learn collaboratively.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  onClick={(e) => {
                    e.preventDefault();
                    onSocialClick?.(label);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-[#6C4CEB] hover:bg-[#6C4CEB] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Community
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {RESOURCE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="mailto:hello@skillswap.example"
                  className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>hello@skillswap.example</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© {year} SkillSwap. Built as a frontend Web Developer Assessment project.</p>
          <p>Static demo powered by React, Vite, Tailwind CSS &amp; LocalStorage.</p>
        </div>
      </div>
    </footer>
  );
}
