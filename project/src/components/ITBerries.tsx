import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import svgPaths from '../imports/svg-8o5yg370gw';
import { ArrowRight } from 'lucide-react';

export function ITBerries() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const logoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#1d1d1d] py-24 overflow-hidden"
    >
      {/* Animated Background Logo */}
      <motion.div
        style={{
          rotate: logoRotate,
          scale: logoScale,
        }}
        className="absolute top-[-100px] right-[200px] opacity-10"
      >
        <svg width="400" height="400" viewBox="0 0 389 369" fill="none">
          <path d={svgPaths.p2ee24b80} stroke="white" strokeWidth="18" />
        </svg>
      </motion.div>

      <div className="max-w-[1920px] mx-auto px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white tracking-[5.5614px]"
            >
              IT BERRIES
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white/90 text-justify leading-relaxed"
            >
              Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est. Morbi commodo, eros in dignissim tempus, lacus odio rutrum augue, in semper sem magna quis tellus. Etiam enim erat, suscipit eu semper a, dictum sit amet elit. Nunc egestas nisi eget enim gravida facilisis. Pellentesque laoreet varius turpis vel pharetra. Ut ante justo, consequat vitae elementum tempor, accumsan nec eros.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.05, x: 10 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-4 text-white hover:text-gray-300 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-white group-hover:w-12 transition-all" />
                <span className="tracking-wide">READ MORE</span>
                <div className="w-8 h-0.5 bg-white group-hover:w-12 transition-all" />
              </div>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            </motion.button>
          </motion.div>

          {/* Right side - Animated IT Logo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center items-center relative h-[400px]"
          >
            {/* Rotating frame */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute"
            >
              <svg width="388" height="368" viewBox="0 0 389 369" fill="none">
                <path d={svgPaths.p2ee24b80} stroke="white" strokeWidth="18" />
              </svg>
            </motion.div>

            {/* IT Text */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 23.887 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                delay: 0.3,
                type: 'spring',
                stiffness: 100,
              }}
              className="text-[280px] text-white tracking-[3.7867px] leading-none"
              style={{
                fontFamily: 'Varela, sans-serif',
              }}
            >
              IT
            </motion.div>

            {/* Decorative circles */}
            <motion.div
              animate={{
                rotate: -360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: { duration: 15, repeat: Infinity, ease: 'linear' },
                scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute top-0 right-0"
            >
              <div className="w-32 h-32 rounded-full border-4 border-white/20" />
            </motion.div>

            <motion.div
              animate={{
                rotate: 360,
                scale: [1, 1.2, 1],
              }}
              transition={{
                rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute bottom-0 left-0"
            >
              <div className="w-24 h-24 rounded-full border-4 border-white/20" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Particle effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * 600,
              opacity: 0,
            }}
            animate={{
              y: [Math.random() * 600, -100],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-1 h-1 bg-white rounded-full"
          />
        ))}
      </div>
    </section>
  );
}
