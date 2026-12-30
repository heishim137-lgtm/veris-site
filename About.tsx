import { motion } from 'framer-motion';
import { aboutText } from '../data/content';

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-y border-white/10 bg-veris-surface/40 px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <p className="text-xs uppercase tracking-[0.35em] text-veris-muted md:col-span-3">
          About VERIS
        </p>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-9"
        >
          <h2
            id="about-heading"
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
          >
            {aboutText.headline}
          </h2>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-veris-muted">
            {aboutText.body}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
