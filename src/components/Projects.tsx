import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Download, ExternalLink, Github, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectCategories, projectsData, type ProjectCategory, type ProjectItem } from '../data/projects';
import { filterProjects, isValidExternalUrl } from '../utils/portfolioFilters';
import { ProjectArtwork } from './ProjectArtwork';

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(
    () => filterProjects(projectsData, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden ivory-grain bg-[#F8F5E9] dark:bg-[#0B1426] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-[460px] w-[460px] rounded-full border border-[#0B1426]/[0.045] artwork-bg opacity-[0.04] [mask-image:radial-gradient(circle,black_30%,transparent_72%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
              03 · Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-[#0B1426] dark:text-[#F8F5E9] text-balance"
            >
              <span className="font-bold">Things I&apos;ve</span>{' '}
              <span className="font-normal text-[#243653] dark:text-[#CBD5E1]">Built.</span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#0B1426] dark:bg-[#F8F5E9]" />
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.68] text-[#243653]/88 dark:text-[#CBD5E1]">
              Exploring ideas, solving problems and building practical solutions across web development, AI concepts and interactive logic.
            </p>
          </div>

          <div className="w-full max-w-xs">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#64748B]" />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or stack..."
                className="w-full rounded-full border border-[#E5E1D5] dark:border-[#243653] bg-[#FFFFFF] dark:bg-[#14213D]/80 py-2.5 pl-11 pr-4 text-sm text-[#14213D] dark:text-[#F8F5E9] placeholder:text-[#64748B] shadow-sm focus:border-[#14213D] dark:focus:border-[#F8F5E9] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Interactive segmented filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#0B1426]/10 dark:border-[#21324F] pb-5"
        >
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:focus-visible:outline-[#F8F5E9] ${
                  active
                    ? 'bg-[#0B1426] text-[#F8F5E9] dark:bg-[#F8F5E9] dark:text-[#0B1426] shadow-sm'
                    : 'bg-[#FFFFFF] dark:bg-[#14213D]/55 border border-[#E5E1D5] dark:border-[#243653] text-[#243653] hover:text-[#0B1426] hover:border-[#14213D]/40 dark:text-[#CBD5E1] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {category}
              </button>
            );
          })}
          <span className="ml-auto text-xs font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            Showing {visibleProjects.length} of {projectsData.length}
          </span>
        </div>

        {/* Sculpted bento project grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#E5E1D5] dark:border-[#21324F] bg-[#FFFFFF] dark:bg-[#14213D]/50 p-12 text-center shadow-editorial">
            <p className="font-display text-xl font-semibold text-[#14213D] dark:text-[#F8F5E9]">
              No matching projects
            </p>
            <p className="mt-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 rounded-full px-6 py-2.5 text-xs font-medium bg-[#0B1426] text-[#F8F5E9] dark:bg-[#F8F5E9] dark:text-[#0B1426]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12">
            {visibleProjects.map((project, idx) => {
              const isWide =
                selectedCategory === 'All' &&
                !searchQuery.trim() &&
                (idx === 0 || idx === 3);
              const colClass = isWide ? 'lg:col-span-7' : idx < 4 ? 'lg:col-span-5' : 'lg:col-span-6';
              const hasGithub = isValidExternalUrl(project.githubUrl);
              const hasApk = isValidExternalUrl(project.apkDownloadUrl ?? null);
              const hasDemo = isValidExternalUrl(project.liveDemoUrl);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col overflow-hidden rounded-[22px] border border-[#E5E1D5] border-t-[3px] border-t-[#0B1426] dark:border-[#243653] dark:border-t-[#F8F5E9] bg-[#FFFFFF] dark:bg-[#14213D]/70 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:border-[#14213D]/35 hover:border-t-[#0B1426] hover:shadow-editorial-lg ${colClass}`}
                >
                  <div className="p-3 pb-0">
                    <div className="overflow-hidden rounded-[14px]">
                      <ProjectArtwork
                        project={project}
                        aspectClass={isWide ? 'aspect-[16/9]' : 'aspect-[16/10]'}
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="font-display mt-2 text-2xl font-bold tracking-[-0.025em] text-[#0B1426] dark:text-[#FFFFFF]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#243653]/80 dark:text-[#CBD5E1]">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-[14.5px] leading-[1.68] text-[#243653] dark:text-[#F8F5E9]/82">
                      {project.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E5E1D5]/80 dark:border-[#21324F]">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                        Problem Addressed
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#243653]/90 dark:text-[#CBD5E1]">
                        {project.problemSolved}
                      </p>
                    </div>

                    <p className="mt-4 text-xs font-semibold text-[#14213D]/80 dark:text-[#F8F5E9]/78">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#0B1426] px-5 py-2 text-xs font-medium text-[#F8F5E9] hover:bg-[#243653] dark:bg-[#F8F5E9] dark:text-[#0B1426] dark:hover:bg-[#E5E1D5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:focus-visible:outline-[#F8F5E9]"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      {hasGithub && (
                        <a
                          href={project.githubUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E5E1D5] dark:border-[#243653] px-4 py-2 text-xs font-medium text-[#14213D] dark:text-[#F8F5E9] hover:border-[#14213D] dark:hover:border-[#F8F5E9] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {hasApk && (
                        <a
                          href={project.apkDownloadUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E5E1D5] dark:border-[#243653] px-4 py-2 text-xs font-medium text-[#14213D] dark:text-[#F8F5E9] hover:border-[#14213D] dark:hover:border-[#F8F5E9] transition-colors whitespace-nowrap shrink-0"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download APK</span>
                        </a>
                      )}

                      {hasDemo && (
                        <a
                          href={project.liveDemoUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E5E1D5] dark:border-[#243653] px-4 py-2 text-xs font-medium text-[#14213D] dark:text-[#F8F5E9] hover:border-[#14213D] dark:hover:border-[#F8F5E9] transition-colors whitespace-nowrap shrink-0"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1426]/78 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#E5E1D5] dark:border-[#243653] bg-[#FFFFFF] dark:bg-[#0B1426] text-[#14213D] dark:text-[#F8F5E9] shadow-editorial-lg"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1426]/88 text-[#F8F5E9] ring-1 ring-[#F8F5E9]/25 hover:bg-[#14213D] dark:bg-[#F8F5E9] dark:text-[#0B1426] dark:ring-0 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <ProjectArtwork project={activeProject} aspectClass="aspect-[16/8]" hideYear />

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-x-2.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span>Project {activeProject.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.status}</span>
                </div>

                <h3
                  id="project-modal-title"
                  className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.02em]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#64748B] dark:text-[#CBD5E1]">
                  {activeProject.subtitle}
                </p>

                <p className="mt-5 text-[15px] leading-[1.7] text-[#243653] dark:text-[#F8F5E9]/85">
                  {activeProject.description}
                </p>

                <div className="mt-6 border-t border-[#E5E1D5] dark:border-[#21324F] pt-5">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                    Problem Being Solved
                  </h4>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-[#243653] dark:text-[#F8F5E9]/85">
                    {activeProject.problemSolved}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5E1D5] dark:border-[#21324F] pt-5">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                    Implementation Highlights
                  </h4>
                  <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.6] text-[#243653] dark:text-[#F8F5E9]/85 list-disc pl-5">
                    {activeProject.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#E5E1D5] dark:border-[#21324F] pt-5">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                    Technology Stack
                  </h4>
                  <p className="mt-2 text-sm font-medium text-[#14213D] dark:text-[#F8F5E9]">
                    {activeProject.stack.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5E1D5] dark:border-[#21324F] pt-5">
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B] dark:text-[#94A3B8]">
                    Repository &amp; Live Links
                  </h4>
                  <p className="mt-2 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                    {isValidExternalUrl(activeProject.githubUrl) ||
                    isValidExternalUrl(activeProject.apkDownloadUrl ?? null) ||
                    isValidExternalUrl(activeProject.liveDemoUrl)
                      ? 'Verified links for this project are available below.'
                      : 'Repository and live deployment links will be published here once finalized.'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {isValidExternalUrl(activeProject.githubUrl) && (
                      <a
                        href={activeProject.githubUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0B1426] px-5 py-2 text-xs font-medium text-[#F8F5E9] hover:bg-[#243653] transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <span>View Source on GitHub</span>
                      </a>
                    )}
                    {isValidExternalUrl(activeProject.apkDownloadUrl ?? null) && (
                      <a
                        href={activeProject.apkDownloadUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#14213D] px-5 py-2 text-xs font-medium text-[#14213D] hover:bg-[#F8F5E9] transition-colors"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download APK</span>
                      </a>
                    )}
                    {isValidExternalUrl(activeProject.liveDemoUrl) && (
                      <a
                        href={activeProject.liveDemoUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#14213D] px-5 py-2 text-xs font-medium text-[#14213D] hover:bg-[#F8F5E9] transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setActiveProject(null)}
                      className="inline-flex min-h-[42px] items-center rounded-full border border-[#E5E1D5] dark:border-[#243653] px-6 py-2 text-xs font-medium text-[#14213D] dark:text-[#F8F5E9] hover:border-[#14213D] dark:hover:border-[#F8F5E9]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
