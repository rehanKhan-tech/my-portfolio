'use client';

import PageTransition from '@/components/PageTransition';
import SectionTitle from '@/components/SectionTitle';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactDetails = [
    {
      icon: Mail,
      label: 'Email',
      value: 'rehan.dev@example.com',
      sub: 'Online 24/7',
      color: 'text-blue-500',
      details: 'Primary contact method. I check emails regularly and typically respond within 2-4 hours during business days.',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+92 300 1234567',
      sub: 'Mon - Fri, 9am - 6pm',
      color: 'text-green-500',
      details: 'For urgent matters or detailed discussions. Outside business hours, please email first.',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Lahore, Pakistan',
      sub: 'Remote Available',
      color: 'text-red-500',
      details: 'Available for remote work globally. Flexible to accommodate different time zones.',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: '+92 300 1234567',
      sub: 'Instant messaging',
      color: 'text-green-500',
      details: 'Quick communication for non-urgent matters. Preferred for project updates and brief discussions.',
    },
    {
      icon: Clock,
      label: 'Response Time',
      value: 'Within 2 hours',
      sub: 'Business hours',
      color: 'text-purple-500',
      details: 'I aim to respond to all inquiries promptly. For urgent matters, please call directly.',
    },
  ];

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto relative">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/3 left-1/3 w-52 h-52 bg-green-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-1/4 right-1/3 w-40 h-40 bg-yellow-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }} />
        </div>
        <SectionTitle 
          title="Contact Me" 
          subtitle="Let's build something amazing together. Reach out for collaborations or just a friendly hello." 
        />

        <div className="grid lg:grid-cols-3 gap-12 mt-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactDetails.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white dark:bg-black p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-gray-50 dark:bg-gray-900 rounded-xl ${item.color}`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider">{item.label}</h4>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">{item.value}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                       <Clock size={12} /> {item.sub}
                    </p>
                    {item.details && (
                      <p className="text-xs text-gray-500 mt-2">{item.details}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="p-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl text-white">
               <MessageSquare size={40} className="mb-4 opacity-50" />
               <h3 className="text-2xl font-bold mb-2">Have a quick question?</h3>
               <p className="opacity-90">I typically respond within 2 hours. Looking forward to hearing from you!</p>
               <div className="mt-4 pt-4 border-t border-white/20">
                 <h4 className="font-bold mb-2">Preferred Contact Methods:</h4>
                 <ul className="text-sm opacity-90 space-y-1">
                   <li>• Email for formal inquiries</li>
                   <li>• WhatsApp for quick updates</li>
                   <li>• Phone for urgent matters</li>
                 </ul>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-white dark:bg-black p-10 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Company (Optional)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    placeholder="Your company name"
                    value={formData.company || ''}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Project Type</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                    placeholder="Enter project type"
                    value={formData.projectType}
                    onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Subject</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Message</label>
                <textarea
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none"
                  placeholder="Tell me more about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-3 text-lg"
              >
                Send Message
                <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
