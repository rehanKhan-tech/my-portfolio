'use client';

import PageTransition from '@/components/PageTransition';
import SectionTitle from '@/components/SectionTitle';
import { motion } from 'framer-motion';
import { 
  Database, 
  Globe, 
  Layout, 
  Server, 
  Cpu, 
  Terminal,
  Zap,
  Users,
  Rocket,
  Clock
} from 'lucide-react';

export default function SkillsPage() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Layout,
      skills: [
        { name: 'React.js', level: 95, details: 'Advanced component architecture, hooks, state management, performance optimization' },
        { name: 'Next.js', level: 92, details: 'SSR, SSG, ISR, API routes, routing, deployment, performance optimization' },
        { name: 'TypeScript', level: 88, details: 'Type safety, generics, interfaces, advanced types, integration with React' },
        { name: 'Tailwind CSS', level: 95, details: 'Utility-first styling, responsive design, custom configurations, plugins' },
        { name: 'Redux/Context API', level: 90, details: 'Global state management, middleware, selectors, performance patterns' },
        { name: 'GraphQL', level: 85, details: 'Apollo Client, mutations, queries, subscriptions, schema design' },
      ],
    },
    {
      title: 'Backend Development',
      icon: Server,
      skills: [
        { name: 'Node.js', level: 90, details: 'Event-driven architecture, streams, async patterns, module system, performance optimization' },
        { name: 'Express.js', level: 92, details: 'Middleware, routing, error handling, authentication, API design patterns' },
        { name: 'REST APIs', level: 95, details: 'Resource modeling, HTTP methods, status codes, versioning, documentation' },
        { name: 'GraphQL', level: 80, details: 'Schema design, resolvers, mutations, subscriptions, Apollo Server' },
        { name: 'Authentication (JWT/OAuth)', level: 88, details: 'Token management, session handling, OAuth providers, security best practices' },
        { name: 'Microservices', level: 82, details: 'Service architecture, communication patterns, containerization, orchestration' },
      ],
    },
    {
      title: 'Database & Cloud',
      icon: Database,
      skills: [
        { name: 'MongoDB', level: 90, details: 'Document modeling, aggregation, indexing, sharding, performance tuning' },
        { name: 'PostgreSQL', level: 85, details: 'Relational modeling, transactions, stored procedures, optimization' },
        { name: 'Firebase', level: 88, details: 'Real-time database, authentication, hosting, cloud functions' },
        { name: 'AWS (S3/EC2)', level: 75, details: 'Storage, compute, deployment, security, monitoring' },
        { name: 'Docker', level: 80, details: 'Containerization, orchestration, images, networking, volumes' },
        { name: 'Redis', level: 78, details: 'In-memory caching, pub/sub, session storage, performance optimization' },
      ],
    },
    {
      title: 'Other Tools',
      icon: Terminal,
      skills: [
        { name: 'Git/GitHub', level: 95, details: 'Branching strategies, workflows, pull requests, collaboration, security' },
        { name: 'CI/CD Pipelines', level: 82, details: 'Automation, testing, deployment, monitoring, rollback strategies' },
        { name: 'Jest/Cypress', level: 78, details: 'Unit testing, integration testing, e2e testing, mocking, coverage' },
        { name: 'Figma (UI/UX)', level: 85, details: 'Prototyping, design systems, collaboration, handoff processes' },
        { name: 'Agile/Scrum', level: 90, details: 'Sprint planning, retrospectives, story mapping, stakeholder management' },
        { name: 'Testing Libraries', level: 80, details: 'React Testing Library, Enzyme, snapshot testing, accessibility testing' },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto relative">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-green-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-1/3 right-1/3 w-40 h-40 bg-yellow-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '3s' }} />
          <div className="absolute top-2/3 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-indigo-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '5s' }} />
        </div>
        <SectionTitle 
          title="Skills & Expertise" 
          subtitle="A comprehensive overview of my technical toolkit and professional capabilities." 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-white dark:bg-black p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg text-purple-600 dark:text-purple-400">
                  <category.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{category.title}</h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                      <span className="text-purple-600 font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
                      />
                    </div>
                    {skill.details && (
                      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                        {skill.details}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-32 grid md:grid-cols-2 gap-16">
          {/* Soft Skills Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-8 text-center md:text-left text-gray-900 dark:text-white">Interpersonal Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Problem Solving', icon: Zap },
                { name: 'Team Collaboration', icon: Users },
                { name: 'Communication', icon: Globe },
                { name: 'Adaptability', icon: Rocket },
                { name: 'Time Management', icon: Clock },
                { name: 'Critical Thinking', icon: Cpu },
              ].map((skill, idx) => (
                <div key={idx} className="p-6 bg-white dark:bg-black rounded-2xl shadow-md flex flex-col items-center text-center gap-3 border border-gray-100 dark:border-gray-800 hover:border-purple-500 transition-colors">
                  <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl text-purple-600 dark:text-purple-400">
                    <skill.icon size={24} />
                  </div>
                  <span className="font-bold text-gray-700 dark:text-gray-300">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Languages Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-8 text-center md:text-left text-gray-900 dark:text-white">Language Proficiency</h3>
            <div className="space-y-8 p-10 bg-slate-900 dark:bg-black rounded-3xl text-white">
              {[
                { lang: 'English', level: 'Professional Working Proficiency', percent: 90 },
                { lang: 'Urdu', level: 'Native or Bilingual Proficiency', percent: 100 },
                { lang: 'Punjabi', level: 'Native or Bilingual Proficiency', percent: 100 },
              ].map((l, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-end mb-3">
                    <div>
                      <h4 className="text-xl font-bold">{l.lang}</h4>
                      <p className="text-sm text-gray-400">{l.level}</p>
                    </div>
                    <span className="text-purple-400 font-black">{l.percent}%</span>
                  </div>
                  <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${l.percent}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-32">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Familiar Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Socket.io', 'WebSockets', 'Stripe API', 'Material UI', 'Shadcn/UI', 
              'Zustand', 'React Query', 'Formik/Yup', 'Prisma', 'NextAuth',
              'Vercel', 'Netlify', 'Postman', 'Linux', 'Vite'
            ].map((tech, idx) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="px-6 py-3 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-xl font-semibold border border-purple-100 dark:border-purple-800"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
