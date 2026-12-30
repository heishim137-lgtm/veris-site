import { motion } from 'framer-motion';

const shapes = [
  { size: 220, left: '66%', top: '22%', rotate: 22, duration: 9, delay: 0 },
  { size: 130, left: '82%', top: '62%', rotate: -14, duration: 11, delay: 0.6 },
  { size: 300, left: '48%', top: '72%', rotate: 8, duration: 13, delay: 1.2 },
];

export default function GeometryFallback() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute border border-white/10 bg-veris-surface/60"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.left,
            top: shape.top,
            rotate: shape.rotate,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{ y: [0, -18, 0] }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: shape.delay,
          }}
        />
      ))}
    </div>
  );
}
