import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity, scale }}
      className="relative min-h-screen flex items-center justify-center py-32 px-6"
    >
      <div className="max-w-5xl mx-auto text-center space-y-16">
        {/* Main philosophy statement */}
        <motion.h2
          className="text-4xl md:text-6xl font-light leading-relaxed text-gray-200 tracking-wide"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Membangun sistem yang{' '}
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            bekerja untuk manusia
          </span>
          , bukan sebaliknya.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Setiap baris kode adalah keputusan. Setiap keputusan adalah investasi. 
          Setiap investasi harus membawa dampak nyata bagi pengguna.
        </motion.p>

        {/* Decorative line */}
        <motion.div
          className="h-px w-64 mx-auto bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.5 }}
        />

        {/* Floating glow effect */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-purple-600/10 blur-[120px] -z-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.section>
  );
}
