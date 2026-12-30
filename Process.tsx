import { motion } from 'framer-motion';
import { processSteps } from '../data/content';

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-veris-muted">How we work</p>
        <h2
          id="process-heading"
          className="mt-5 font-display text-5xl font-semibold leading-none tracking-tight md:text-7xl"
        >
          OUR PROCESS
        </h2>

        <ol className="mt-20 grid gap-12 md:grid-cols-5 md:gap-6">
          {processSteps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative border-t border-white/15 pt-8"
            >
              <span className="block font-display text-sm text-veris-accent">{step.number}</span>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-veris-muted">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
