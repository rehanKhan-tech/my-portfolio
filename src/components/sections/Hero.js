'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-purple-950/20 to-black relative overflow-hidden"
    >
      {/* Enhanced Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse-slow" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, -180, -360]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gradient-to-tl from-blue-500/30 to-purple-500/30 rounded-full blur-3xl animate-pulse-slow" 
        />
        {/* Floating particles */}
        <motion.div
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10], rotate: [0, 180, 360] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400 rounded-full opacity-60 animate-wave"
        />
        <motion.div
          animate={{ y: [20, -20, 20], x: [10, -10, 10], rotate: [0, -180, -360] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-1/3 w-3 h-3 bg-pink-400 rounded-full opacity-40 animate-wave"
        />
        {/* Additional animated elements */}
        <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-blue-400 rounded-full opacity-30 animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-green-400 rounded-full opacity-25 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/4 right-1/2 w-2 h-2 bg-yellow-400 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-gray-900 dark:text-white relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tighter text-gray-900 dark:text-white leading-none drop-shadow-sm"
          >
            Hi, I&apos;m{' '}
            <span className="inline-block">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Rehan
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-2xl md:text-4xl mb-8 font-light text-gray-800 dark:text-gray-200 max-w-4xl mx-auto leading-relaxed"
          >
            <span className="font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">MERN Stack Developer</span> crafting high-performance, scalable web experiences.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-gray-700 dark:text-gray-300 leading-relaxed"
          >
            Transforming complex ideas into elegant, user-centric digital solutions with modern web technologies.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
          >
            <Link
              href="/contact"
              className="group relative px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold hover:shadow-2xl hover:shadow-purple-500/50 transition-all transform hover:scale-105 flex items-center gap-2 overflow-hidden shadow-lg btn-professional"
            >
              <span className="relative z-10">Get In Touch</span>
              <Mail size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <Link
              href="/projects"
              className="group px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-4 bg-transparent border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white rounded-full font-bold hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl btn-professional"
            >
              View My Work
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex gap-6 justify-center mt-16"
          >
            {[
              { icon: Github, href: 'https://github.com', color: 'hover:text-gray-900 dark:hover:text-white', bg: 'hover:bg-gray-100 dark:hover:bg-gray-800' },
              { icon: Linkedin, href: 'https://linkedin.com', color: 'hover:text-blue-600', bg: 'hover:bg-blue-50 dark:hover:bg-blue-900/20' },
              { icon: Mail, href: 'mailto:rehan.dev@example.com', color: 'hover:text-purple-600', bg: 'hover:bg-purple-50 dark:hover:bg-purple-900/20' },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.color} ${social.bg} transition-all duration-300 border-2 border-gray-200 dark:border-gray-700 hover:border-transparent shadow-md hover:shadow-xl`}
              >
                <social.icon size={20} className="sm:hidden" />
                <social.icon size={24} className="hidden sm:block" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 sm:bottom-10"
        >
          <Link href="/about" className="text-gray-500 dark:text-white/70 hover:text-gray-900 dark:hover:text-white animate-bounce inline-block transition-colors">
            <ArrowDown size={28} className="sm:hidden" />
            <ArrowDown size={36} className="hidden sm:block" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
