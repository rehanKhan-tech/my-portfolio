'use client';

import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle';
import { Code, Palette, Rocket, Users } from 'lucide-react';
import Image from 'next/image';

export default function About() {
  const features = [
    {
      icon: Code,
      title: 'Clean Code',
      description:
        'Writing maintainable and scalable code following best practices',
    },
    {
      icon: Palette,
      title: 'Creative Design',
      description: 'Crafting beautiful and intuitive user interfaces',
    },
    {
      icon: Rocket,
      title: 'Fast Performance',
      description: 'Optimizing applications for speed and efficiency',
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborating effectively with cross-functional teams',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="About Me"
          subtitle="Passionate developer dedicated to creating amazing digital experiences"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Animated background glowing rings */}
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 90, 0]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity,
                ease: "linear" 
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-2 border-dashed border-purple-500/30 rounded-full -z-10" 
            />
            <motion.div 
              animate={{ 
                scale: [1.1, 1, 1.1],
                rotate: [0, -90, 0]
              }}
              transition={{ 
                duration: 15, 
                repeat: Infinity,
                ease: "linear" 
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-dotted border-pink-500/20 rounded-full -z-10" 
            />

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative w-full max-w-[400px] group"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(124,58,237,0.3)] z-10 border-4 border-white dark:border-slate-800">
                <Image
                  src="/assets/images/RehanKhan.png"
                  alt="Rehan Khan"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                />
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Decorative background elements */}
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl -z-0 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" 
              />
              <motion.div 
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-tr from-blue-600 to-purple-500 rounded-2xl -z-0 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" 
              />
              
              {/* Tech Badge Overlay */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-10 -right-8 z-20 bg-white dark:bg-slate-900 px-6 py-3 rounded-2xl shadow-2xl border border-gray-100 dark:border-slate-700 hidden lg:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-black text-gray-900 dark:text-white text-sm">Open for Projects</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* CONTENT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
              A Junior <span className="text-purple-600">MERN Developer</span> & Creative Problem Solver
            </h3>

            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed font-medium">
              I&apos;m a dedicated web developer with a strong foundation in <span className="text-gray-900 dark:text-white font-bold">React, Next.js, and Node.js</span>. 
              My passion lies in crafting high-performance, accessible, and visually stunning digital products that solve real-world problems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 group hover:border-purple-500 transition-colors"
                >
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon
                      className="text-purple-600 dark:text-purple-400"
                      size={28}
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
