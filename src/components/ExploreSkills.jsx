import { useMemo, useState } from 'react';
import { Search, X, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data/skillsData.js';
import SkillCard from './SkillCard.jsx';

export default function ExploreSkills({ onSelectSkill }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter skills by both search query and selected category together
  const filteredSkills = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SKILLS.filter((skill) => {
      const matchesCategory =
        activeCategory === 'All' || skill.category === activeCategory;
      const matchesQuery =
        query === '' ||
        skill.name.toLowerCase().includes(query) ||
        skill.description.toLowerCase().includes(query) ||
        skill.category.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const hasActiveFilters = searchQuery.trim() !== '' || activeCategory !== 'All';

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('All');
  };

  return (
    <section
      id="explore-skills"
      className="relative bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#6C4CEB]">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Explore Skills
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Discover skills worth swapping
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Browse student-led topics across technology, design, communication,
            creative media, and business. Search or filter to find your next match.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-10 rounded-3xl border border-slate-200/80 bg-[#f8f7ff] p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills by name (e.g., React, Figma, Python)..."
                aria-label="Search skills by name"
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-all focus:border-[#6C4CEB] focus:outline-none focus:ring-4 focus:ring-[#6C4CEB]/12"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Category Filter Chips */}
            <div
              role="group"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-2"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isSelected}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm cursor-pointer ${
                      isSelected
                        ? 'bg-[#6C4CEB] text-white shadow-[0_6px_16px_-4px_rgba(108,76,235,0.5)]'
                        : 'border border-slate-200 bg-white text-slate-600 hover:border-[#6C4CEB]/40 hover:text-[#6C4CEB]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Counter Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3.5 text-xs text-slate-500 sm:text-sm">
            <p>
              Showing{' '}
              <span className="font-semibold text-slate-900">
                {filteredSkills.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-slate-900">{SKILLS.length}</span>{' '}
              {filteredSkills.length === 1 ? 'skill' : 'skills'}
              {activeCategory !== 'All' && (
                <>
                  {' '}
                  in <span className="font-semibold text-[#6C4CEB]">{activeCategory}</span>
                </>
              )}
              {searchQuery.trim() !== '' && (
                <>
                  {' '}
                  matching{' '}
                  <span className="font-semibold text-slate-900">
                    “{searchQuery.trim()}”
                  </span>
                </>
              )}
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-[#6C4CEB] transition-colors hover:text-[#4c2cb8] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Skills Grid or Empty State */}
        {filteredSkills.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredSkills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onLearnMore={onSelectSkill}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-[#f8f7ff]/70 px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#6C4CEB] shadow-sm ring-1 ring-slate-200/80">
              <Search className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              No matching skills found
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              We couldn’t find any skills matching your current search and category
              filter. Try a different keyword or view all available skills.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6C4CEB] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(108,76,235,0.5)] transition-all hover:bg-[#5a38d9] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>View All Skills</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
