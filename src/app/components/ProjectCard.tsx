import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface ProjectCardProps {
  title: string;
  subtitle: string;
  description: string[];
  tags: string[];
  imageUrl: string;
  index: number;
  accent: 'purple' | 'blue' | 'gold' | 'emerald' | 'red';
}

export function ProjectCard({ title, subtitle, description, tags, imageUrl, index, accent }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.5]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -50]);

  // ✅ Parallax lebih halus (biar nggak bikin kosong)
  const imageY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const accentColors = {
    purple: {
      gradient: 'from-purple-600/20 to-purple-900/20',
      border: 'border-purple-500/30',
      text: 'text-purple-400',
      glow: 'shadow-purple-500/20',
    },
    blue: {
      gradient: 'from-blue-600/20 to-blue-900/20',
      border: 'border-blue-500/30',
      text: 'text-blue-400',
      glow: 'shadow-blue-500/20',
    },
    gold: {
      gradient: 'from-yellow-600/20 to-yellow-900/20',
      border: 'border-yellow-500/30',
      text: 'text-yellow-400',
      glow: 'shadow-yellow-500/20',
    },
    emerald: {
      gradient: 'from-emerald-600/20 to-emerald-900/20',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      glow: 'shadow-emerald-500/20',
    },
    red: {
      gradient: 'from-red-600/20 to-red-900/20',
      border: 'border-red-500/30',
      text: 'text-red-400',
      glow: 'shadow-red-500/20',
    },
  };

  const colors = accentColors[accent];
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, scale, y }}
      className="relative min-h-screen flex items-center justify-center py-32 px-6"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className={`grid md:grid-cols-2 gap-16 items-center ${isEven ? '' : 'md:grid-flow-dense'}`}>
          {/* Content */}
          <motion.div
            className={`space-y-8 ${isEven ? '' : 'md:col-start-2'}`}
            initial={{ opacity: 0, x: isEven ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Project number */}
            <motion.div
              className={`text-6xl font-light ${colors.text} opacity-30`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.3 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              0{index + 1}
            </motion.div>

            {/* Title */}
            <div>
              <h3 className={`text-4xl md:text-5xl font-light tracking-wide mb-2 ${colors.text}`}>{title}</h3>
              <p className="text-gray-500 tracking-widest uppercase text-sm">{subtitle}</p>
            </div>

            {/* Description */}
            <div className="space-y-4">
              {description.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  className="text-gray-400 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Tags */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 bg-transparent border ${colors.border} text-gray-400 text-xs tracking-wider`}
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <Dialog>
              <DialogTrigger asChild>
                <motion.button
                  type="button"
                  className={`group flex items-center gap-2 ${colors.text} hover:text-white transition-colors duration-300`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  whileHover={{ x: 5 }}
                >
                  <span className="tracking-wider">Lihat Detail</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.button>
              </DialogTrigger>

              <DialogContent className="sm:max-w-4xl bg-black border-gray-800">
                <DialogHeader>
                  <DialogTitle className={`text-2xl md:text-3xl font-light tracking-wide ${colors.text}`}>
                    {title}
                  </DialogTitle>
                  <DialogDescription className="text-gray-400 tracking-widest uppercase text-xs md:text-sm">
                    {subtitle}
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                  {/* ✅ Modal image: lebih rapi & jelas */}
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-gray-800 bg-gray-900/30">
                    <img
                      src={imageUrl}
                      alt={`${title} — preview`}
                      className="absolute inset-0 w-full h-full object-contain p-2"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 bg-transparent border ${colors.border} text-gray-400 text-xs tracking-wider`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-3">
                    {description.map((paragraph, idx) => (
                      <p key={idx} className="text-gray-400 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>

          {/* Image */}
          <motion.div
            className={`relative ${isEven ? '' : 'md:col-start-1 md:row-start-1'}`}
            initial={{ opacity: 0, x: isEven ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {/* ✅ Tambahin group supaya hover effect bisa diatur rapi */}
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-900/50 border border-gray-800 rounded-xl group">
              {/* ✅ Gambar dibuat FULL + jelas + parallax aman */}
              <motion.img
                src={imageUrl}
                alt={title}
                style={{ y: imageY }}
                className="absolute inset-0 w-full h-full object-cover object-top scale-[1.06] opacity-100 transition-transform duration-700 will-change-transform"
                loading="lazy"
                decoding="async"
              />

              {/* ✅ Overlay dibuat sangat tipis & hilang saat hover (biar jelas) */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${colors.gradient} opacity-15 group-hover:opacity-0 transition-opacity duration-500`}
              />

              {/* Border glow effect */}
              <div
                className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-2xl ${colors.glow}`}
              />
            </div>

            {/* Decorative blur */}
            <motion.div
              className={`absolute -bottom-12 w-96 h-96 bg-gradient-to-br ${colors.gradient} blur-3xl -z-10 ${
                isEven ? '-right-12' : '-left-12'
              }`}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
