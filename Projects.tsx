import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { projects, type Project } from '../data/projects';

const statusLabel: Record<Project['status'], string> = {
  live: 'Live website',
  demonstration: 'Portfolio demonstration',
};

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const openProject = (project: Project, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(project);
  };

  const closeProject = () => {
    setActive(null);
    triggerRef.current?.focus();
  };

  // Lock background scroll, support Escape to close, and move focus into the dialog.
  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActive(null);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [active]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-veris-muted">Selected projects</p>
        <h2
          id="projects-heading"
          className="mt-5 font-display text-5xl font-semibold leading-none tracking-tight text-white md:text-8xl"
        >
          SELECTED WORK
        </h2>

        <ul className="mt-16 border-t border-white/10">
          {projects.map((project, index) => (
            <li key={project.id} className="border-b border-white/10">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => openProject(project, event.currentTarget)}
                className="group flex w-full items-center gap-4 py-8 text-left md:gap-10 md:py-12"
              >
                <span className="w-8 shrink-0 font-display text-sm text-veris-muted md:w-12">
                  0{index + 1}
                </span>
                <span className="flex-1 font-display text-3xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-veris-accent md:text-6xl">
                  {project.name}
                </span>
                <span className="hidden shrink-0 text-sm text-veris-muted md:block">
                  {project.category}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-veris-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-veris-accent md:h-8 md:w-8"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            key="project-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="fixed inset-0 z-50 overflow-y-auto bg-veris-bg/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mx-auto flex min-h-full max-w-5xl flex-col px-6 pb-16 pt-[max(1.5rem,env(safe-area-inset-top))] md:px-12">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.35em] text-veris-muted">
                  {statusLabel[active.status]}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeProject}
                  aria-label="Close project details"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-veris-accent hover:text-veris-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-veris-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <motion.div
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mt-16 md:mt-24"
              >
                <p className="text-sm text-veris-muted">{active.category}</p>
                <h3
                  id="project-dialog-title"
                  className="mt-4 font-display text-5xl font-semibold leading-none tracking-tight text-white md:text-8xl"
                >
                  {active.name}
                </h3>
                <p className="mt-10 max-w-2xl text-lg leading-relaxed text-veris-muted">
                  {active.description}
                </p>

                <div className="mt-12">
                  {active.liveUrl ? (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-veris-accent px-7 py-4 font-display text-sm font-semibold uppercase tracking-wider text-veris-bg transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      Visit live website
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="text-sm text-veris-muted">
                      This is a portfolio demonstration, so there is no live link to visit.
                    </p>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
