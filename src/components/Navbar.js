'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/skills', label: 'Skills' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 backdrop-blur-xl bg-white/80 dark:bg-black/80 shadow-lg border-b border-gray-200/20 dark:border-white/10'
          : 'py-5 bg-white/70 dark:bg-black/70 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="group flex items-center gap-1.5 sm:gap-2 md:gap-3 flex-shrink-0">
            <motion.div 
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 bg-gradient-to-tr from-purple-600 via-purple-500 to-pink-600 rounded-xl flex items-center justify-center text-white font-black text-base sm:text-lg md:text-xl shadow-lg shadow-purple-500/30"
            >
              RK
            </motion.div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg md:text-xl font-black tracking-tight bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity block leading-tight truncate">
                Rehan Khan
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 dark:text-gray-400 font-medium truncate block">MERN Developer</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center space-x-0.5 md:space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-item relative px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-full text-[10px] sm:text-xs md:text-sm font-bold transition-all duration-300 ${
                    isActive 
                      ? 'text-white dark:text-white' 
                      : 'text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full -z-10 shadow-lg shadow-purple-500/30"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            className="sm:hidden text-gray-900 dark:text-white p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex-shrink-0"
          >
            {isOpen ? <X size={20} className="md:hidden" /> : <Menu size={20} className="md:hidden" />}
            {isOpen ? <X size={24} className="hidden md:block" /> : <Menu size={24} className="hidden md:block" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="sm:hidden backdrop-blur-2xl bg-white/95 dark:bg-black/95 absolute top-20 left-2 right-2 sm:top-24 sm:left-4 sm:right-4 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-gray-200/50 dark:border-white/10"
          >
            <div className="px-3 py-4 sm:px-4 sm:py-6 md:py-8 space-y-0.5 sm:space-y-1 md:space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2.5 sm:px-4 sm:py-3 md:px-6 md:py-4 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold transition-all ${
                    pathname === link.href 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
