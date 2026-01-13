import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import svgPaths from '../imports/svg-8o5yg370gw';

interface HeroProps {
  scrollToSection: (section: string) => void;
}

export function Hero({ scrollToSection }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 1.2, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="relative bg-black h-screen overflow-hidden">
      {/* Background overlay with diagonal design */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ rotate: 9.667, x: -200 }}
          animate={{ rotate: 9.667, x: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute top-[-192px] left-[752.77px] w-[1802.3px] h-[1373.99px]"
        >
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1803 1374">
            <path d="M0 0H1802.3V1373.99H0L0 0Z" fill="black" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 h-full flex items-center justify-between max-w-[1920px] mx-auto px-16">
        {/* Left side - Text content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 space-y-8"
        >
          <motion.div variants={itemVariants}>
            <p className="text-white/90">Hi, I am</p>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-white">
            Tomasz Gajda
          </motion.h1>

          <motion.p variants={itemVariants} className="text-[#909090] text-[25px]">
            Front-end Developer / UI Designer
          </motion.p>

          {/* Social Icons */}
          <motion.div variants={itemVariants} className="flex gap-6 pt-8">
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-[#c4c4c4] flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer"
            >
              <Linkedin className="w-6 h-6 text-black" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-[#c4c4c4] flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer"
            >
              <Github className="w-6 h-6 text-black" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 bg-[#c4c4c4] flex items-center justify-center shadow-lg hover:bg-white transition-colors cursor-pointer"
            >
              <Mail className="w-6 h-6 text-black" />
            </motion.a>
          </motion.div>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute left-16 top-16"
          >
            <div className="w-[60px] h-[50px] relative">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58 50">
                <g>
                  <path d={svgPaths.p246cea80} fill="white" />
                  <path d={svgPaths.p135de800} fill="white" />
                </g>
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* Right side - Image */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 flex justify-end items-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative w-[783px] h-[877px] overflow-hidden"
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute inset-0 bg-[#d7d7d7] transform rotate-[9.667deg]"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzc21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzkzNjg1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Tomasz Gajda"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 1.5,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => scrollToSection('about')}
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
