'use client';

import Hero from '@/components/sections/Hero';
import PageTransition from '@/components/PageTransition';
import SectionTitle from '@/components/SectionTitle';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Code, Database, Smartphone, Zap, Shield, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen pt-20">
        <Hero />
        
        {/* Quick Intro Section */}
        <section className="py-32 px-4 bg-gray-50 dark:bg-slate-900 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-50/20 to-transparent dark:via-purple-950/10 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <SectionTitle title="What I Do" subtitle="I help brands and businesses stand out with modern, high-quality digital products." />
            <div className="grid md:grid-cols-3 gap-8 text-center mt-16">
              {[
                { icon: Code, title: 'Frontend Development', text: 'Specializing in React & Next.js to build fast, responsive, and SEO-friendly interfaces.' },
                { icon: Database, title: 'Backend Solutions', text: 'Designing robust and scalable server-side architectures using Node.js and Express.' },
                { icon: Smartphone, title: 'Responsive Design', text: 'Ensuring your application looks and works perfectly on every screen size.' },
              ].map((item, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group p-10 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-purple-500 dark:hover:border-purple-500 transition-all hover:-translate-y-2 bg-white dark:bg-black shadow-elevation-low hover:shadow-elevation-high"
                >
                   <motion.div 
                     whileHover={{ scale: 1.1, rotate: 5 }}
                     className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-3xl flex items-center justify-center mx-auto mb-8 text-purple-600 dark:text-purple-400 shadow-lg group-hover:shadow-purple-500/30 transition-shadow"
                   >
                     <item.icon size={40} />
                   </motion.div>
                   <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{item.title}</h3>
                   <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">{item.text}</p>
                   <ul className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
                     {item.title === 'Frontend Development' && [
                       <li key="1">• React.js & Next.js expertise</li>,
                       <li key="2">• Responsive & mobile-first design</li>,
                       <li key="3">• Performance optimization</li>
                     ]}
                     {item.title === 'Backend Solutions' && [
                       <li key="1">• RESTful API development</li>,
                       <li key="2">• Authentication & security</li>,
                       <li key="3">• Database design & optimization</li>
                     ]}
                     {item.title === 'Responsive Design' && [
                       <li key="1">• Mobile-first approach</li>,
                       <li key="2">• Cross-browser compatibility</li>,
                       <li key="3">• Progressive Web Apps (PWA)</li>
                     ]}
                   </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* My Core Values Section */}
        <section className="py-32 px-4 bg-gray-50 dark:bg-slate-900 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-5xl font-black mb-10 text-gray-900 dark:text-white leading-tight">My Core Values</h2>
                <div className="space-y-8">
                  {[
                    { icon: Zap, title: 'Performance First', text: 'Speed is a feature. I prioritize performance to ensure the best possible user experience.' },
                    { icon: Shield, title: 'Quality Code', text: 'I write clean, maintainable, and well-documented code that stands the test of time.' },
                    { icon: Heart, title: 'User-Centric', text: 'I build with the end-user in mind, focusing on accessibility and intuitive interactions.' },
                  ].map((val, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15, duration: 0.5 }}
                      className="flex gap-6 group"
                    >
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 10 }}
                        className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/50 transition-shadow"
                      >
                        <val.icon size={24} />
                      </motion.div>
                      <div>
                        <h4 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{val.title}</h4>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{val.text}</p>
                        <ul className="mt-3 space-y-1 text-sm text-gray-500 dark:text-gray-400">
                          {val.title === 'Performance First' && [
                            <li key="1">• Page load speed optimization</li>,
                            <li key="2">• Efficient rendering techniques</li>,
                            <li key="3">• Bundle size reduction</li>
                          ]}
                          {val.title === 'Quality Code' && [
                            <li key="1">• Clean, maintainable code</li>,
                            <li key="2">• Comprehensive testing</li>,
                            <li key="3">• Code reviews & documentation</li>
                          ]}
                          {val.title === 'User-Centric' && [
                            <li key="1">• Accessibility compliance</li>,
                            <li key="2">• Intuitive UX design</li>,
                            <li key="3">• Cross-device compatibility</li>
                          ]}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative group"
              >
                <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-[2.5rem] p-1 h-[500px] shadow-2xl overflow-hidden hover:shadow-purple-500/30 transition-shadow">
                  <div className="bg-slate-900 w-full h-full rounded-[2.3rem] p-12 flex items-center justify-center text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-transparent to-pink-600/20" />
                    <div className="relative z-10">
                      <p className="text-3xl font-serif italic text-gray-200 mb-8 leading-relaxed">
                        &quot;Design is not just what it looks like and feels like. Design is how it works.&quot;
                      </p>
                      <p className="text-purple-400 font-bold text-lg">— Steve Jobs</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Content Callouts */}
        <section className="py-32 px-4 bg-gray-50 dark:bg-slate-900 relative overflow-hidden">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/50 to-transparent" />
          </div>
          
          <div className="max-w-7xl mx-auto space-y-40 relative z-10">
            
            {/* About Callout */}
            <motion.div 
              className="grid md:grid-cols-2 gap-20 items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
               <div className="space-y-10">
                 <motion.h2 
                   className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight"
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.2 }}
                 >
                   Driven by Passion, Focused on Quality
                 </motion.h2>
                 <motion.p 
                   className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl"
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.3 }}
                 >
                   I am a skilled MERN Stack Developer with over 3 years of experience who believes in the power of code to solve real-world problems. My journey is fueled by a desire to create seamless, efficient, and beautiful digital solutions that make a difference.
                 </motion.p>
                 <motion.div 
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.4 }}
                   className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
                 >
                   {[
                     { value: "3+", label: "Years Experience" },
                     { value: "50+", label: "Projects Completed" },
                     { value: "15+", label: "Happy Clients" },
                     { value: "10+", label: "Technologies Mastered" },
                   ].map((stat, idx) => (
                     <div key={idx} className="text-center p-4 bg-white dark:bg-black rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                       <div className="text-3xl font-bold text-purple-600">{stat.value}</div>
                       <div className="text-sm text-gray-500">{stat.label}</div>
                     </div>
                   ))}
                 </motion.div>
                 <motion.div
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.4 }}
                 >
                   <Link href="/about" className="inline-flex items-center gap-3 text-purple-600 font-bold hover:gap-6 transition-all text-xl group">
                     Learn more about my journey <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                   </Link>
                 </motion.div>
               </div>
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.8, delay: 0.1 }}
                 viewport={{ once: true }}
                 className="relative group"
               >
                 <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-[2.5rem] opacity-25 group-hover:opacity-60 blur-2xl transition-all duration-700 animate-pulse"></div>
                 
                 <motion.div 
                   animate={{ y: [0, -15, 0] }}
                   transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                   className="relative aspect-[4/5] md:h-[550px] bg-gradient-to-br from-slate-900 to-black dark:from-black dark:to-slate-900 rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white dark:border-gray-800"
                 >
                   <Image
                     src="/assets/images/RehanKhan.png"
                     alt="Rehan Khan"
                     fill
                     className="object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/40 to-transparent flex items-end p-10">
                     <div className="space-y-2">
                        <span className="text-white text-5xl font-black tracking-tighter block">REHAN KHAN</span>
                        <span className="text-purple-400 text-xl font-bold tracking-widest block uppercase">MERN Stack Developer</span>
                     </div>
                   </div>
                 </motion.div>

                 {/* Decorative element */}
                 <motion.div 
                   animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                   className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-purple-600/40 to-pink-600/40 rounded-full blur-3xl" 
                 />
               </motion.div>
            </motion.div>

            {/* Projects Callout */}
            <motion.div 
              className="grid md:grid-cols-2 gap-20 items-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
               <div className="md:order-2 space-y-10 text-right">
                 <motion.h2 
                   className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight"
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.2 }}
                 >
                   Building Digital Excellence
                 </motion.h2>
                 <motion.p 
                   className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl ml-auto"
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.3 }}
                 >
                   From AI-powered tools to complex management systems, I&apos;ve worked on a variety of projects that showcase my ability to handle complex requirements and deliver high-quality results.
                 </motion.p>
                 <motion.div
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.4 }}
                   className="flex justify-end"
                 >
                   <Link href="/projects" className="inline-flex items-center gap-3 text-purple-600 font-bold hover:gap-6 transition-all text-xl group">
                     Explore all my projects <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                   </Link>
                 </motion.div>
               </div>
               <motion.div 
                 className="md:order-1 relative group"
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, delay: 0.1 }}
               >
                 <div className="absolute -inset-4 bg-gradient-to-r from-pink-600 via-orange-500 to-red-500 rounded-3xl opacity-25 group-hover:opacity-50 blur-xl transition-all"></div>
                 <div className="relative h-[550px] bg-gradient-to-br from-slate-900 to-black rounded-[2rem] shadow-2xl flex items-center justify-center text-white overflow-hidden border-4 border-white/10">
                   <div className="absolute inset-0 bg-gradient-to-br from-pink-600/20 via-orange-500/20 to-red-500/20" />
                   <div className="relative z-10 text-center px-8">
                     <motion.div 
                       animate={{ scale: [1, 1.05, 1] }}
                       transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                       className="text-8xl font-black mb-6 tracking-wider"
                     >
                       PROJECTS
                     </motion.div>
                     <div className="flex justify-center gap-4 flex-wrap max-w-md">
                       {['React', 'Next.js', 'Node.js', 'MongoDB', 'TypeScript'].map((tech, i) => (
                         <motion.span 
                           key={tech}
                           initial={{ opacity: 0, y: 20 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true }}
                           transition={{ delay: 0.5 + i * 0.1 }}
                           className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-bold border border-white/20"
                         >
                           {tech}
                         </motion.span>
                       ))}
                     </div>
                   </div>
                 </div>
               </motion.div>
            </motion.div>

          </div>
        </section>

        {/* Simple Process Section */}
        <section className="py-24 px-4 bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-16 text-gray-900 dark:text-white">My Working Process</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Plan', text: 'Gathering requirements and defining the project scope.' },
                { step: '02', title: 'Design', text: 'Creating wireframes and high-fidelity UI designs.' },
                { step: '03', title: 'Build', text: 'Turning designs into functional, clean code.' },
                { step: '04', title: 'Deploy', text: 'Testing, optimizing, and launching the final product.' },
              ].map((item, idx) => (
                <div key={idx} className="relative">
                   <div className="text-6xl font-black text-gray-100 dark:text-gray-800 mb-4">{item.step}</div>
                   <h4 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{item.title}</h4>
                   <p className="text-gray-600 dark:text-gray-400">{item.text}</p>
                   <ul className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
                     {item.title === 'Plan' && [
                       <li key="1">• Requirements analysis</li>,
                       <li key="2">• Technical architecture</li>,
                       <li key="3">• Timeline estimation</li>
                     ]}
                     {item.title === 'Design' && [
                       <li key="1">• Wireframing & prototyping</li>,
                       <li key="2">• UI/UX design</li>,
                       <li key="3">• User testing</li>
                     ]}
                     {item.title === 'Build' && [
                       <li key="1">• Agile development</li>,
                       <li key="2">• Code reviews</li>,
                       <li key="3">• Continuous integration</li>
                     ]}
                     {item.title === 'Deploy' && [
                       <li key="1">• Quality assurance</li>,
                       <li key="2">• Performance testing</li>,
                       <li key="3">• Maintenance & support</li>
                     ]}
                   </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Me Section */}
        <section className="py-24 px-4 bg-gray-50 dark:bg-slate-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Why Choose Me?</h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">I combine technical expertise with a commitment to your success.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Fast Delivery', text: 'I understand the importance of time-to-market and work efficiently.' },
                { title: 'Scalable Solutions', text: 'I build applications that can grow with your business.' },
                { title: 'Modern Tech Stack', text: 'I use the latest tools to ensure your product is future-proof.' },
                { title: 'Great Communication', text: 'I keep you updated throughout the entire development process.' },
              ].map((item, idx) => (
                <div key={idx} className="p-8 rounded-2xl bg-white dark:bg-black border border-gray-100 dark:border-gray-800 hover:border-purple-500 transition-colors">
                  <h4 className="text-xl font-bold mb-4 text-purple-600 dark:text-purple-400">{item.title}</h4>
                  <p className="text-gray-600 dark:text-gray-400">{item.text}</p>
                  <ul className="mt-4 space-y-2 text-sm text-gray-500 dark:text-gray-400">
                    {item.title === 'Fast Delivery' && [
                      <li key="1">• Agile methodology</li>,
                      <li key="2">• Efficient workflows</li>,
                      <li key="3">• Clear milestone tracking</li>
                    ]}
                    {item.title === 'Scalable Solutions' && [
                      <li key="1">• Future-ready architecture</li>,
                      <li key="2">• Modular code structure</li>,
                      <li key="3">• Cloud-native solutions</li>
                    ]}
                    {item.title === 'Modern Tech Stack' && [
                      <li key="1">• Latest frameworks</li>,
                      <li key="2">• Security best practices</li>,
                      <li key="3">• Performance optimization</li>
                    ]}
                    {item.title === 'Great Communication' && [
                      <li key="1">• Regular updates</li>,
                      <li key="2">• Transparent reporting</li>,
                      <li key="3">• Available across timezones</li>
                    ]}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 px-4 bg-white dark:bg-black">
          <div className="max-w-7xl mx-auto">
            <SectionTitle title="Client Testimonials" subtitle="What people say about working with me." />
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {[
                { name: 'John Smith', role: 'CEO at TechFlow', text: 'Rehan is an exceptional developer. He delivered our project on time and exceeded our expectations in terms of quality and performance.' },
                { name: 'Sarah Johnson', role: 'Marketing Director', text: 'The attention to detail and the ability to turn complex requirements into a simple UI is what makes Rehan stand out. Highly recommended!' },
                { name: 'Michael Brown', role: 'Founder of StartupX', text: 'Working with Rehan was a breeze. He is professional, communicative, and really knows his stuff when it comes to the MERN stack.' },
              ].map((t, idx) => (
                <div key={idx} className="p-8 bg-white dark:bg-black rounded-3xl shadow-xl relative border dark:border-gray-800">
                  <div className="text-purple-600 text-6xl absolute top-4 right-8 opacity-10 font-serif">&quot;</div>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 italic">&quot;{t.text}&quot;</p>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">{t.name}</h4>
                    <p className="text-purple-600 text-sm">{t.role}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex flex-wrap gap-2">
                      {t.name === 'John Smith' && ['MERN Stack', 'Performance', 'Delivery'].map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">{tag}</span>
                      ))}
                      {t.name === 'Sarah Johnson' && ['UI/UX', 'Attention to Detail', 'Communication'].map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">{tag}</span>
                      ))}
                      {t.name === 'Michael Brown' && ['Professionalism', 'Technical Skills', 'Reliability'].map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-4 bg-gray-50 dark:bg-slate-900">
          <div className="max-w-3xl mx-auto">
            <SectionTitle title="Common Questions" subtitle="Find answers to frequently asked questions about my work and process." />
            <div className="mt-12 space-y-6">
              {[
                { q: 'What technologies do you specialize in?', a: 'I specialize in the MERN stack (MongoDB, Express, React, Node.js) and Next.js for full-stack web development.' },
                { q: 'Do you work with international clients?', a: 'Yes, I have worked with clients from various parts of the world and am comfortable with remote collaboration across different time zones.' },
                { q: 'What is your typical project timeline?', a: 'Project timelines vary depending on the complexity. A simple website might take 2-3 weeks, while a complex web application can take 2-3 months.' },
                { q: 'How do you handle project communication?', a: 'I primarily use tools like Slack, Trello, or Jira for project tracking, and scheduled video calls for updates and feedback.' },
              ].map((faq, idx) => (
                <div key={idx} className="p-6 bg-white dark:bg-black rounded-2xl border border-gray-100 dark:border-gray-800">
                  <h4 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{faq.q}</h4>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                  {faq.q === 'What technologies do you specialize in?' && (
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                      <h5 className="font-bold text-gray-700 dark:text-gray-300 mb-2">Additional Technologies:</h5>
                      <div className="flex flex-wrap gap-2">
                        {['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'Redux', 'GraphQL'].map((tech, i) => (
                          <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">{tech}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {faq.q === 'Do you work with international clients?' && (
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                      <h5 className="font-bold text-gray-700 dark:text-gray-300 mb-2">Time Zone Coverage:</h5>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">Available for EST, PST, GMT, and IST time zones with flexible scheduling for meetings and updates.</p>
                    </div>
                  )}
                  {faq.q === 'What is your typical project timeline?' && (
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                      <h5 className="font-bold text-gray-700 dark:text-gray-300 mb-2">Timeline Examples:</h5>
                      <ul className="text-gray-600 dark:text-gray-400 text-sm space-y-1">
                        <li>• Landing Pages: 1-2 weeks</li>
                        <li>• Full-Stack Applications: 4-8 weeks</li>
                        <li>• Complex Systems: 2-4 months</li>
                      </ul>
                    </div>
                  )}
                  {faq.q === 'How do you handle project communication?' && (
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                      <h5 className="font-bold text-gray-700 dark:text-gray-300 mb-2">Communication Tools:</h5>
                      <div className="flex flex-wrap gap-2">
                        {['Slack', 'Discord', 'Zoom', 'Trello', 'GitHub', 'Email'].map((tool, i) => (
                          <span key={i} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">{tool}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-32 px-4 bg-gray-50 dark:bg-slate-900 relative overflow-hidden">
          {/* Animated background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-slate-900 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,_rgba(147,51,234,0.3)_0%,_transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,_rgba(236,72,153,0.3)_0%,_transparent_50%)]" />
          
          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div 
              className="bg-gradient-to-br from-slate-900 via-purple-900/90 to-slate-900 dark:from-black dark:via-purple-950/90 dark:to-black rounded-[3rem] p-20 text-center text-white shadow-2xl relative overflow-hidden border border-white/10"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Glowing effect */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 pointer-events-none animate-glow" />
              
              <motion.h2 
                className="text-6xl font-black mb-8 text-white relative z-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Ready to start a project?
              </motion.h2>
              
              <motion.p 
                className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto relative z-10 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                I&apos;m currently available for freelance work and full-time positions. Let&apos;s collaborate to bring your vision to life with cutting-edge web technologies.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Link 
                  href="/contact" 
                  className="group relative px-12 py-6 bg-gradient-to-r from-white to-gray-100 text-slate-900 font-black rounded-full hover:scale-105 transition-all inline-block text-xl shadow-2xl hover:shadow-white/30 relative z-10 overflow-hidden"
                >
                  <span className="relative z-10">Get in touch now</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
                </Link>
              </motion.div>
              
              {/* Floating tech icons */}
              <div className="absolute top-10 left-10 text-6xl opacity-10 animate-float">⚡</div>
              <div className="absolute bottom-10 right-10 text-5xl opacity-10 animate-float delay-1000">🚀</div>
              <div className="absolute top-1/3 right-20 text-4xl opacity-10 animate-float delay-2000">💻</div>
            </motion.div>
          </div>
        </section>

      </main>
    </PageTransition>
  );
}
