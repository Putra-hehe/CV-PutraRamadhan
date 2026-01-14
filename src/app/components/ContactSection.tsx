import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Mail, Github, Linkedin, Instagram } from 'lucide-react';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ramadhanputra259@gmail.com',
      href: 'mailto:ramadhanputra259@gmail.com'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'putra-hehe',
      href: 'https://github.com/putra-hehe'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Rizky Saputra Ramadhan',
      href: 'https://www.linkedin.com/in/putra-ramadhan-901aa9284?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@putrarizky',
      href: 'https://www.instagram.com/rizkysaputraramadhan_/'
    }
  ];

  return (
    <motion.section
      ref={sectionRef}
      style={{ opacity, y }}
      className="relative min-h-screen flex items-center justify-center py-32 px-6"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left side - Title and CTA */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h2 className="text-6xl md:text-7xl font-light tracking-wide mb-6">
                Let's Build
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Together
                </span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Punya visi untuk membangun sesuatu yang berdampak? 
                Mari berkolaborasi dan wujudkan ide menjadi realitas digital.
              </p>
            </div>

            <motion.a
              href="mailto:rizky@example.com"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-purple-500/30 
                       text-purple-300 hover:border-purple-500 hover:text-white transition-all duration-500 overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <span className="relative z-10 tracking-widest">Start a Conversation</span>
              <Mail className="w-5 h-5 relative z-10" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-20"
              />
            </motion.a>
          </motion.div>

          {/* Right side - Contact links */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            {contacts.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-6 bg-gray-900/30 border border-gray-800 
                         hover:border-purple-500/30 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-purple-500/10 
                              border border-purple-500/20 group-hover:border-purple-500/50 transition-colors">
                  <contact.icon className="w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="text-gray-500 text-sm mb-1">{contact.label}</div>
                  <div className="text-gray-300 group-hover:text-white transition-colors">
                    {contact.value}
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Decorative glow */}
        <motion.div
          className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-purple-600/10 to-blue-600/10 blur-3xl -z-10"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.section>
  );
}
