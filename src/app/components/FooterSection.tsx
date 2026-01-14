import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <motion.footer
      ref={sectionRef}
      style={{ opacity }}
      className="relative min-h-[60vh] flex items-center justify-center py-32 px-6 border-t border-gray-900"
    >
      <div className="max-w-5xl mx-auto text-center space-y-12">
        {/* Main message */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-2xl md:text-3xl font-light text-gray-300 leading-relaxed">
            Dibuat dengan <span className="text-purple-400">niat</span>, 
            dieksekusi dengan <span className="text-blue-400">disiplin</span>, 
            dan didedikasikan untuk <span className="text-purple-400">dampak</span>.
          </p>
          
          <motion.div
            className="h-px w-48 mx-auto bg-gradient-to-r from-transparent via-gray-700 to-transparent"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.3 }}
          />
        </motion.div>

        {/* Credits */}
        <motion.div
          className="space-y-4 text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="text-sm tracking-widest">
            RIZKY SAPUTRA RAMADHAN
          </p>
          <p className="text-xs">
            Universitas Pembangunan Nasional "Veteran" Yogyakarta
          </p>
          <p className="text-xs text-gray-700">
            © 2024 — Designed & Developed with precision
          </p>
        </motion.div>

        {/* Final fade */}
        <motion.div
          className="pt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 1 }}
        >
          <p className="text-xs text-gray-800 italic tracking-wider">
            Every great system starts with a single line of code.
          </p>
        </motion.div>

        {/* Ambient glow */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 bg-gradient-to-t from-purple-600/5 to-transparent blur-3xl -z-10"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.footer>
  );
}
