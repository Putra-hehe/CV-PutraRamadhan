import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
// NOTE: The original Make/Figma export used a `figma:asset/*` import.
// For a standard Vite project, import the file from src/assets instead.
import profileImage from '@/assets/1cc0ed05cc99f4b9bdb291feb0c2c8e8ea72e85f.png';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity, y }}
      className="relative min-h-screen flex items-center justify-center py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <motion.h2
              className="text-5xl md:text-6xl font-light tracking-wide"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Prolog
            </motion.h2>

            <motion.div
              className="space-y-6 text-gray-400 text-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p>
                Saya bukan hanya menulis kode—saya membangun sistem yang bekerja untuk manusia. 
                Sebagai mahasiswa Informatika di <span className="text-purple-400">Universitas Pembangunan Nasional "Veteran" Yogyakarta</span>, 
                saya percaya bahwa teknologi terbaik adalah yang tidak terlihat, tetapi terasa.
              </p>
              <p>
                Setiap proyek adalah cerita tentang memecahkan masalah nyata dengan pendekatan yang strategis, 
                pengalaman pengguna yang mulus, dan kode yang bersih. Dari gamifikasi pengembangan diri hingga 
                sistem informasi yang kompleks—saya membangun produk digital yang berdampak.
              </p>
              <p className="text-purple-300 italic">
                "Disiplin adalah fondasi. Eksekusi adalah kunci. Dampak adalah tujuan."
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {['UI/UX Design', 'System Architecture', 'Full-Stack Development', 'Product Strategy'].map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-900/50 border border-gray-800 text-gray-400 text-sm tracking-wider"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-transparent to-blue-600/20 z-10" />
              
              {/* Profile image */}
              <img
                src={profileImage}
                alt="Rizky Saputra Ramadhan"
                className="w-full h-full object-cover transition-all duration-700"
              />

              {/* Border frame */}
              <div className="absolute inset-0 border border-purple-500/20 pointer-events-none" />
            </div>

            {/* Decorative element */}
            <motion.div
              className="absolute -bottom-8 -right-8 w-64 h-64 bg-gradient-to-br from-purple-600/10 to-blue-600/10 blur-3xl -z-10"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
