'use client';

import { useState, useMemo } from 'react';
import {
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  BarChart3,
  Database,
  BrainCircuit,
  TrendingUp,
  Gamepad2,
  Sigma,
  Wind,
} from 'lucide-react';
import { projects } from '@/data/projects';
import type { Project, ProjectRole } from '@/data/projects';
import { useLanguage } from '@/lib/language-context';
import { translations } from '@/data/translations';
import { GithubIcon, NotionIcon } from '@/components/Icons';
import ProjectDetails from './ProjectDetails';

type FilterOption = 'All' | ProjectRole;

const INITIAL_VISIBLE = 6;

const ROLE_BADGE_STYLES: Record<ProjectRole, string> = {
  'Analytics & BI':
    'bg-[#83E6B2]/15 text-[#83E6B2] border-[#83E6B2]/35',
  'ML & Statistics':
    'bg-emerald-400/12 text-emerald-200 border-emerald-300/30',
  'SQL & Database':
    'bg-teal-400/12 text-teal-200 border-teal-300/30',
};

function getProjectIcon(id: string) {
  switch (id) {
    case 'global-ecommerce-sales':
      return BarChart3;
    case 'mu-performance-analysis':
      return TrendingUp;
    case 'healthone-db-design':
      return Database;
    case 'jakarta-air-quality':
      return Wind;
    case 'video-game-sales-powerbi':
      return Gamepad2;
    case 'spss-statistical-analysis':
      return Sigma;
    default:
      return BrainCircuit;
  }
}

export default function Projects() {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

  const filterTabs: { key: FilterOption; label: string; count: number }[] = useMemo(
    () => [
      { key: 'All', label: t.filter_all, count: projects.length },
      {
        key: 'Analytics & BI',
        label: t.filter_da,
        count: projects.filter((p) => p.roles.includes('Analytics & BI')).length,
      },
      {
        key: 'ML & Statistics',
        label: t.filter_ds,
        count: projects.filter((p) => p.roles.includes('ML & Statistics')).length,
      },
      {
        key: 'SQL & Database',
        label: t.filter_de,
        count: projects.filter((p) => p.roles.includes('SQL & Database')).length,
      },
    ],
    [t.filter_all, t.filter_da, t.filter_ds, t.filter_de],
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((p) => p.roles.includes(activeFilter));
  }, [activeFilter]);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_VISIBLE);

  const hasMore = filteredProjects.length > INITIAL_VISIBLE;

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    setShowAll(false);
  };

  return (
    <section
      id="projects"
      className="py-24 bg-[#0B1715] relative overflow-hidden"
      aria-labelledby="projects-heading"
    >
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[300px] bg-[#83E6B2]/5 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[#83E6B2] text-xl sm:text-2xl font-bold">
              04.
            </span>
            <h2
              id="projects-heading"
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
            >
              {t.title}
            </h2>
            <div className="h-px bg-white/10 flex-1 ml-4" aria-hidden="true" />
          </div>
          <p className="text-[#A7B6AF] text-sm mt-2 ml-10">{t.subtitle}</p>
        </div>

        {/* Multi-Role Filter Tabs */}
        <div
          className="flex flex-wrap gap-2.5 mb-10"
          role="tablist"
          aria-label="Filter projects by role"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(tab.key)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-semibold border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83E6B2] ${
                  isActive
                    ? 'bg-[#83E6B2] text-[#0B1715] border-[#83E6B2] shadow-lg shadow-[#83E6B2]/15'
                    : 'bg-[#12231F] text-[#A7B6AF] border-white/10 hover:border-[#83E6B2]/50 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-md leading-none ${
                    isActive
                      ? 'bg-[#0B1715]/15 text-[#0B1715]'
                      : 'bg-white/5 text-[#83E6B2]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => {
            const title = project.title[lang];
            const shortDesc = project.shortDesc[lang];
            const metrics = project.metrics[lang].slice(0, 3);
            const Icon = getProjectIcon(project.id);
            const hasLinks = Boolean(
              project.githubUrl ||
                project.notionUrl ||
                (project.demoLinks && project.demoLinks.length > 0),
            );

            return (
              <article
                key={project.id}
                className="group relative bg-[#12231F] border border-white/10 rounded-2xl overflow-hidden hover:border-[#83E6B2]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#83E6B2]/10 flex flex-col"
              >
                {/* Visual Preview Header */}
                <div className="relative overflow-hidden border-b border-white/10 bg-[#091311]">
                  {project.image ? (
                    <div className="w-full h-44 overflow-hidden relative">
                      <img
                        src={project.image}
                        alt={title}
                        className="w-full h-full object-cover object-top transform transition-all duration-500 ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        className="absolute inset-0 bg-[#83E6B2]/20 mix-blend-multiply opacity-70 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-32 relative flex items-center justify-between px-6 bg-gradient-to-br from-[#091311] via-[#10201C] to-[#0B1715]">
                      <div
                        className="absolute inset-0 opacity-[0.07] pointer-events-none"
                        style={{
                          backgroundImage:
                            'radial-gradient(#83E6B2 1px, transparent 1px)',
                          backgroundSize: '18px 18px',
                        }}
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#83E6B2]/10 border border-[#83E6B2]/25 flex items-center justify-center group-hover:scale-105 group-hover:bg-[#83E6B2]/20 transition-all duration-300">
                          <Icon
                            size={20}
                            className="text-[#83E6B2]"
                            aria-hidden="true"
                          />
                        </div>
                        <span className="font-mono text-[11px] text-[#A7B6AF] leading-snug">
                          {project.domain}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  {/* Role Badges + Period */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.roles.map((role) => (
                        <span
                          key={role}
                          className={`font-mono text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md border ${ROLE_BADGE_STYLES[role]}`}
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-[#83A195] shrink-0">
                      {project.period}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-bold text-lg leading-snug mb-2.5 group-hover:text-[#83E6B2] transition-colors duration-300">
                    {title}
                  </h3>

                  {/* 1-Sentence Summary */}
                  <p className="text-[#A7B6AF] text-sm leading-relaxed mb-4">
                    {shortDesc}
                  </p>

                  {/* Key Metric Chips (max 3, wrap cleanly without clipping) */}
                  {metrics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {metrics.map((metric) => (
                        <span
                          key={metric}
                          className="font-mono text-[11px] font-semibold text-white bg-white/[0.06] border border-white/15 px-2.5 py-1 rounded-lg whitespace-normal break-words leading-tight"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Tool Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5 font-mono text-[11px] mt-auto">
                    {project.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[#83E6B2] bg-[#83E6B2]/10 border border-[#83E6B2]/20 px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Direct Link Buttons (only render URLs that exist) */}
                  {hasLinks && (
                    <div className="flex flex-wrap gap-2 mb-4 pt-3 border-t border-white/10">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#D1DDD7] bg-white/[0.04] hover:bg-white/10 hover:text-[#83E6B2] border border-white/10 hover:border-[#83E6B2]/40 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <GithubIcon size={13} />
                          <span>{t.github}</span>
                        </a>
                      )}
                      {project.notionUrl && (
                        <a
                          href={project.notionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#D1DDD7] bg-white/[0.04] hover:bg-white/10 hover:text-[#83E6B2] border border-white/10 hover:border-[#83E6B2]/40 px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <NotionIcon size={13} />
                          <span>{t.notion}</span>
                        </a>
                      )}
                      {project.demoLinks?.map((demo) => (
                        <a
                          key={demo.url}
                          href={demo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#0B1715] bg-[#83E6B2] hover:bg-[#6dd4a0] px-2.5 py-1.5 rounded-lg transition-colors"
                        >
                          <ExternalLink size={12} />
                          <span>{demo.label[lang]}</span>
                        </a>
                      ))}
                    </div>
                  )}

                  {/* View Details Action */}
                  <button
                    onClick={() => setSelected(project)}
                    className={`inline-flex items-center gap-2 text-white font-mono text-xs font-semibold group-hover:text-[#83E6B2] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83E6B2] rounded py-1 w-fit ${
                      !hasLinks ? 'pt-3 border-t border-white/10 w-full' : ''
                    }`}
                    aria-label={`${t.view_details}: ${title}`}
                  >
                    <span>{t.view_details}</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1 text-[#83E6B2]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Show All / Show Less Toggle */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#83E6B2] bg-[#12231F] hover:bg-[#83E6B2] hover:text-[#0B1715] border border-[#83E6B2]/40 px-6 py-3 rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83E6B2]"
            >
              {showAll ? (
                <>
                  <span>{t.show_less}</span>
                  <ChevronUp size={16} aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>
                    {t.show_all} ({filteredProjects.length})
                  </span>
                  <ChevronDown size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Project detail modal */}
      {selected && (
        <ProjectDetails project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
