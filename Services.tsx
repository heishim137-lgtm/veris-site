import { motion } from 'framer-motion';
import { services } from '../data/content';

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-veris-muted">Services</p>
        <h2
          id="services-heading"
          className="mt-5 font-display text-5xl font-semibold leading-none tracking-tight md:text-8xl"
        >
          WHAT WE DO
        </h2>

        <div className="mt-20 space-y-24 md:mt-32 md:space-y-40">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`grid gap-8 md:grid-cols-12 md:items-end ${
                index % 2 === 1 ? 'md:pl-24' : ''
              }`}
            >
              <div className="md:col-span-4">
                <p className="font-display text-sm text-veris-accent">
                  0{index + 1} / {service.label}
                </p>
                <div aria-hidden="true" className="mt-6 h-px w-16 bg-veris-accent" />
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                  {service.headline}
                </h3>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-veris-muted">
                  {service.description}
                </p>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full border border-white/10 px-4 py-2 text-xs text-veris-muted"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
