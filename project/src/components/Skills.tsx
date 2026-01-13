import { motion } from 'motion/react';
import { useState } from 'react';

interface Skill {
  name: string;
  icon: string;
  color: string;
  level: number;
}

const usingNow: Skill[] = [
  { name: 'HTML5', icon: '🌐', color: '#FF5722', level: 95 },
  { name: 'CSS3', icon: '🎨', color: '#2196F3', level: 90 },
  { name: 'SASS', icon: '💅', color: '#CF649A', level: 85 },
  { name: 'JAVASCRIPT', icon: '⚡', color: '#F7DF1E', level: 88 },
  { name: 'REACT', icon: '⚛️', color: '#53C1DE', level: 92 },
  { name: 'BOOTSTRAP', icon: '🅱️', color: '#563D7C', level: 87 },
  { name: 'GIT', icon: '🔀', color: '#F05032', level: 90 },
  { name: 'FIGMA', icon: '🎯', color: '#F24E1E', level: 85 },
];

const learning: Skill[] = [
  { name: 'NODEJS', icon: '🟢', color: '#539E43', level: 70 },
  { name: 'TYPESCRIPT', icon: '📘', color: '#007ACC', level: 75 },
  { name: 'MONGODB', icon: '🍃', color: '#47A248', level: 65 },
];

const otherSkills: Skill[] = [
  { name: 'UI/UX Design', icon: '🎨', color: '#FF6B6B', level: 88 },
  { name: 'Responsive Design', icon: '📱', color: '#4ECDC4', level: 92 },
  { name: 'Performance', icon: '⚡', color: '#FFD93D', level: 85 },
  { name: 'Accessibility', icon: '♿', color: '#95E1D3', level: 80 },
];

interface SkillCardProps {
  skill: Skill;
  index: number;
}

function SkillCard({ skill, index }: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div
        className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
        style={{
          borderTop: `4px solid ${skill.color}`,
        }}
      >
        {/* Background gradient on hover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.1 : 0 }}
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `linear-gradient(135deg, ${skill.color} 0%, transparent 100%)`,
          }}
        />

        <div className="relative z-10 flex flex-col items-center space-y-4">
          {/* Icon */}
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.2, 1] : 1,
              rotate: isHovered ? [0, 10, -10, 0] : 0,
            }}
            transition={{ duration: 0.5 }}
            className="text-6xl"
          >
            {skill.icon}
          </motion.div>

          {/* Skill name */}
          <h3 className="text-black text-center tracking-[3.2491px]">{skill.name}</h3>

          {/* Progress bar */}
          <div className="w-full">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                className="h-full rounded-full"
                style={{ backgroundColor: skill.color }}
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.5 }}
              className="text-center mt-2 text-gray-600"
            >
              {skill.level}%
            </motion.p>
          </div>
        </div>

        {/* Decorative corner */}
        <motion.div
          animate={{
            scale: isHovered ? 1 : 0,
            rotate: isHovered ? 0 : -180,
          }}
          transition={{ duration: 0.3 }}
          className="absolute top-0 right-0 w-16 h-16"
          style={{
            background: `linear-gradient(135deg, ${skill.color} 0%, transparent 100%)`,
            borderRadius: '0 16px 0 100%',
          }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="bg-[#f5f5f5] py-24">
      <div className="max-w-[1920px] mx-auto px-16">
        {/* Using Now */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-black tracking-[5.5614px] mb-12 text-center">USING NOW:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {usingNow.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Learning */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-black tracking-[5.5614px] mb-12 text-center">LEARNING:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {learning.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Other Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-black tracking-[5.5614px] mb-12 text-center">OTHER SKILLS:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {otherSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * 1000,
              }}
              animate={{
                y: [Math.random() * 1000, Math.random() * 1000 - 100],
                x: [
                  Math.random() * window.innerWidth,
                  Math.random() * window.innerWidth + 50,
                ],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
