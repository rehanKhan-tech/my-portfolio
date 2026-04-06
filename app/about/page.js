'use client';

import PageTransition from '@/components/PageTransition';
import SectionTitle from '@/components/SectionTitle';
import { Briefcase, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  const experiences = [
    {
      company: 'Code Enterprises',
      role: 'Junior MERN Developer',
      period: '2024 - Present',
      description: 'Developing and maintaining web applications using MongoDB, Express.js, React, and Node.js. Implementing scalable features and optimizing performance.',
    },
    {
      company: 'Freelance',
      role: 'Full Stack Web Developer',
      period: '2023 - 2024',
      description: 'Worked on various projects for international clients, focusing on responsive design and seamless user experience.',
    },
  ];

  const education = [
    {
      school: 'University of Engineering and Technology',
      degree: 'BS in Computer Science',
      period: '2020 - 2024',
      description: 'Specialized in Software Engineering and Web Technologies.',
    },
  ];

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto relative">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-pink-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/3 left-1/3 w-40 h-40 bg-green-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>
        <SectionTitle 
          title="About Me" 
          subtitle="A passionate developer dedicated to building exceptional digital experiences." 
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative group h-[400px] sm:h-[500px] lg:h-[600px]"
          >
            {/* Background Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-[3rem] opacity-20 group-hover:opacity-40 blur-3xl transition-all duration-1000"></div>
            
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.4)] border-4 border-white/10"
            >
              <Image
                src="/assets/images/RehanKhan.png"
                alt="Rehan Khan"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-10 text-white">
                 <motion.h3 
                   initial={{ y: 20, opacity: 0 }}
                   whileInView={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.5 }}
                   className="text-5xl font-black mb-2 tracking-tight"
                 >
                   Rehan Khan
                 </motion.h3>
                 <motion.p 
                   initial={{ y: 20, opacity: 0 }}
                   whileInView={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.7 }}
                   className="text-2xl text-purple-400 font-bold"
                 >
                   Junior MERN Stack Developer
                 </motion.p>
              </div>
            </motion.div>

            {/* Floating decorative elements */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -left-10 w-24 h-24 border-4 border-dashed border-purple-500/30 rounded-full"
            />
          </motion.div>

          <div className="space-y-8">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-gray-900 dark:text-white"
            >
              My Journey as a Developer
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
            >
              I started my journey with a curious mind and a passion for technology. Over the years, I&apos;ve honed my skills in the MERN stack, constantly learning and adapting to the latest industry standards.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
            >
              My goal is to build applications that not only look great but also provide real value to users. I believe in clean code, scalability, and performance.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4 sm:gap-6"
            >
              {[
                { label: 'Experience', value: '1+ Years' },
                { label: 'Projects', value: '20+' },
                { label: 'Clients', value: '10+' },
                { label: 'Coffee', value: 'Infinity' },
              ].map((stat) => (
                <div key={stat.label} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
            
            {/* Enhanced section with more detailed stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <h4 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Core Competencies</h4>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Architecture', value: 'Full-Stack' },
                  { label: 'Frameworks', value: 'React/Next.js' },
                  { label: 'Databases', value: 'MongoDB/PostgreSQL' },
                  { label: 'Cloud', value: 'AWS/Vercel' },
                ].map((comp, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <div className="text-sm font-bold text-purple-600">{comp.value}</div>
                    <div className="text-xs text-gray-500">{comp.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-24">
          {/* Enhanced Services Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">What I Offer</h3>
            <div className="grid gap-6">
              {[
                { 
                  title: 'Full Stack Development', 
                  desc: 'Building complete web solutions from database to frontend.', 
                  details: ['React/Next.js frontend', 'Node.js backend', 'MongoDB/PostgreSQL databases']
                },
                { 
                  title: 'API Integration', 
                  desc: 'Connecting your app with 3rd party services like Stripe, Twilio, etc.', 
                  details: ['RESTful APIs', 'GraphQL', 'Third-party integrations']
                },
                { 
                  title: 'Performance Optimization', 
                  desc: 'Making sure your app loads instantly and runs smoothly.', 
                  details: ['Bundle optimization', 'Caching strategies', 'Database optimization']
                },
                { 
                  title: 'Maintenance & Support', 
                  desc: 'Ensuring your application stays up-to-date and bug-free.', 
                  details: ['Bug fixes', 'Feature updates', 'Security patches']
                },
              ].map((service, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 bg-white dark:bg-black rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow"
                >
                  <h4 className="text-xl font-bold mb-2 text-purple-600">{service.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
                  <ul className="mt-3 space-y-1 text-sm text-gray-500 dark:text-gray-400">
                    {service.details.map((detail, i) => (
                      <li key={i}>• {detail}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Enhanced Philosophy Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900 dark:bg-black p-10 rounded-3xl text-white flex flex-col justify-center"
          >
            <h3 className="text-3xl font-bold mb-6 text-white">My Philosophy</h3>
            <div className="space-y-6 text-lg text-gray-300">
              <p>
                I believe that technology should serve people, not the other way around. Every line of code I write is aimed at making someone&apos;s life easier or more enjoyable.
              </p>
              <p>
                I value simplicity, reliability, and continuous improvement. I&apos;m never satisfied with &quot;good enough&quot; – I&apos;m always looking for ways to make things better.
              </p>
              <p>
                To me, coding is an art form. It requires creativity, logic, and a deep understanding of how things work together.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="text-purple-600" size={32} />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Experience</h3>
            </div>
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l-2 border-purple-200 dark:border-purple-800 py-4"
              >
                <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-purple-600" />
                <div className="text-sm font-bold text-purple-600 mb-1">{exp.period}</div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h4>
                <div className="text-gray-500 mb-3">{exp.company}</div>
                <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
                
                {/* Add more details about the experience */}
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <h5 className="font-bold text-gray-700 dark:text-gray-300 mb-2">Key Responsibilities:</h5>
                  <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                    {exp.role.includes('Developer') && [
                      <li key="1">• Developed and maintained web applications</li>,
                      <li key="2">• Collaborated with cross-functional teams</li>,
                      <li key="3">• Optimized application performance</li>
                    ]}
                    {exp.role.includes('MERN') && [
                      <li key="4">• Implemented full-stack solutions</li>,
                      <li key="5">• Integrated third-party APIs</li>
                    ]}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-purple-600" size={32} />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h3>
            </div>
            {education.map((edu, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l-2 border-purple-200 dark:border-purple-800 py-4"
              >
                <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-purple-600" />
                <div className="text-sm font-bold text-purple-600 mb-1">{edu.period}</div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">{edu.degree}</h4>
                <div className="text-gray-500 mb-3">{edu.school}</div>
                <p className="text-gray-600 dark:text-gray-400">{edu.description}</p>
                
                {/* Add more details about the education */}
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <h5 className="font-bold text-gray-700 dark:text-gray-300 mb-2">Relevant Coursework:</h5>
                  <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                    {[
                      <li key="1">• Data Structures & Algorithms</li>,
                      <li key="2">• Database Management Systems</li>,
                      <li key="3">• Software Engineering</li>,
                      <li key="4">• Web Technologies</li>
                    ]}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}