'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

export default function ProjectCard({
  title,
  description,
  detailedDescription,
  outcomes,
  challenges,
  image,
  tags,
  githubUrl,
  liveUrl,
  index,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group bg-white dark:bg-black rounded-3xl overflow-hidden shadow-xl hover:shadow-[0_20px_50px_rgba(124,58,237,0.2)] transition-all duration-500 border border-gray-100 dark:border-gray-800"
    >
      {/* IMAGE */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        <div className="absolute top-4 right-4 flex gap-2">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-purple-600 transition-all transform hover:scale-110"
            >
              <Github size={20} />
            </a>
          )}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-purple-600 transition-all transform hover:scale-110"
            >
              <ExternalLink size={20} />
            </a>
          )}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-8">
        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight group-hover:text-purple-600 transition-colors">
          {title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 mb-4 text-base leading-relaxed">
          {detailedDescription || description}
        </p>

        {/* Outcomes and Challenges */}
        {(outcomes || challenges) && (
          <div className="mb-4">
            {outcomes && (
              <div className="mb-3">
                <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Outcomes:</h4>
                <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                  {outcomes.slice(0, 2).map((outcome, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-purple-500 mr-1">•</span>
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {challenges && (
              <div>
                <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Challenges:</h4>
                <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                  {challenges.slice(0, 2).map((challenge, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-purple-500 mr-1">•</span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAGS */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-xs font-bold rounded-full bg-purple-50 dark:bg-purple-900 text-purple-600 dark:text-purple-400 border border-purple-100 dark:border-purple-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
