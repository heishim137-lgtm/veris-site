import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useMediaQuery } from '../lib/useMediaQuery';
import { BUSINESS } from '../lib/config';
import GeometryFallback from './GeometryFallback';

const Geometry3D = lazy(() => import('./Geometry3D'));

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: 'easeOut' as const },
});

export default function Hero() {
  // The 3D scene is desktop-only and skipped when reduced motion is requested.
  const canUse3D = useMediaQuery(
    '(min-width: 768px) and (prefers-reduced-motion: no-preference)'
  );

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-16 pt-32 md:px-12 md:pb-24"
    >
      <div className="absolute inset-0">
        {canUse3D ? (
          <Suspense fallback={<GeometryFallback />}>
            <Geometry3D />
          </Suspense>
        ) : (
          <GeometryFallback />
        )}
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.p
          {...reveal(0.1)}
          className="text-xs uppercase tracking-[0.35em] text-veris-muted"
        >
          {BUSINESS.slogan}
        </motion.p>

        <motion.h1
          id="hero-heading"
          {...reveal(0.25)}
          className="mt-6 font-display text-[3.25rem] font-semibold leading-[0.95] tracking-tight text-white md:text-[7.5rem]"
        >
          DIGITAL FOR THE NEXT GENERATION OF BUSINESS.
        </motion.h1>

        <motion.p
          {...reveal(0.45)}
          className="mt-8 max-w-xl text-base leading-relaxed text-veris-muted md:text-lg"
        >
          We design powerful digital experiences and intelligent systems that help ambitious
          businesses move forward.
        </motion.p>

        <motion.div {...reveal(0.6)} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-veris-accent px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider text-veris-bg transition-transform duration-300 hover:scale-[1.03]"
          >
            EXPLORE OUR WORK
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-300 hover:border-veris-accent hover:text-veris-accent"
          >
            START A PROJECT
          </a>
        </motion.div>
      </div>
    </section>
  );
}
