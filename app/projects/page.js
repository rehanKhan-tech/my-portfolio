"use client";

import PageTransition from "@/components/PageTransition";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Code Enterprises",
      description:
        "Code Enterprises is doing great work in delivering clean, scalable, and modern digital solutions. Impressive execution and attention to detail",
      detailedDescription:
        "A comprehensive enterprise solution built with Next.js and TypeScript, featuring secure payment processing with Stripe integration and robust data management with MongoDB. This project involved architecting a scalable system with role-based access control, real-time notifications, and advanced analytics dashboard.",
      outcomes: [
        "Improved system performance by 40%",
        "Reduced server costs by 25%",
        "Enhanced security with JWT authentication",
      ],
      challenges: [
        "Integrating complex payment flows",
        "Optimizing database queries",
        "Implementing real-time features",
      ],
      image: "/assets/images/codenterprise.png",
      tags: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
      githubUrl: "https://github.com",
      liveUrl: "https://www.codenterprise.com/",
    },
    {
      title: "AI Resume Maker",
      description:
        "A collaborative task management application with real-time updates, team collaboration, and project tracking.",
      detailedDescription:
        "An innovative AI-powered resume builder that leverages machine learning algorithms to create personalized resumes based on user input. Built with React for the frontend and Node.js for the backend, with real-time collaboration features using Socket.io and PostgreSQL for reliable data persistence.",
      outcomes: [
        "Increased user engagement by 60%",
        "Reduced resume creation time by 75%",
        "Improved user satisfaction scores",
      ],
      challenges: [
        "Implementing AI recommendation engine",
        "Real-time synchronization",
        "Complex form validation",
      ],
      image: "/assets/images/resume.png",
      tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "AI Video Resume Maker",
      description:
        "AI Video Resume Maker is a smart and innovative solution that modernizes the hiring process. Great use of AI to help candidates stand out.",
      detailedDescription:
        "A cutting-edge video resume platform that uses artificial intelligence to analyze and enhance video content for job applications. Features include video processing, facial recognition, speech analysis, and interactive video player. Built with Vue.js for a reactive UI, Express for backend services, Redis for caching, and Chart.js for analytics visualization.",
      outcomes: [
        "Processed over 10,000 video resumes",
        "Achieved 99.9% uptime",
        "Reduced video processing time by 50%",
      ],
      challenges: [
        "Video encoding optimization",
        "Real-time processing",
        "Cross-browser compatibility",
      ],
      image: "/assets/images/video.png",
      tags: ["Vue.js", "Express", "Redis", "Chart.js"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Human Resource Management",
      description:
        "Impressed by the work on HRM at ikmal.sa — effective HR management is the backbone of any successful organization. Keep empowering teams.",
      detailedDescription:
        "A comprehensive Human Resource Management system designed to streamline HR operations for medium to large organizations. This mobile-first application built with React Native allows HR professionals to manage employee records, track attendance, process payroll, and monitor performance. Integration with OpenWeather API provides location-based weather data for outdoor workforce management.",
      outcomes: [
        "Reduced HR administrative tasks by 50%",
        "Improved employee satisfaction by 35%",
        "Enhanced data accuracy",
      ],
      challenges: [
        "Complex workflow automation",
        "Data privacy compliance",
        "Offline synchronization",
      ],
      image: "/assets/images/hrm-dashboard.png",
      tags: ["React Native", "OpenWeather API", "Redux"],
      githubUrl: "https://github.com",
      liveUrl: "https://ikmal.sa",
    },
    {
      title: "Orange Buddies",
      description:
        "Orange Buddies is doing a great job! Excited to see innovative ideas and creative solutions coming from your platform. Keep it up.",
      detailedDescription:
        "A social networking platform connecting users with similar interests and hobbies. Built with Next.js for optimal performance, MDX for dynamic content, Tailwind CSS for styling, and deployed on Vercel for seamless scaling. The platform features real-time chat, event planning, interest-based communities, and multimedia sharing capabilities.",
      outcomes: [
        "Reached 10,000+ active users",
        "Achieved 4.8/5 user rating",
        "Reduced page load time by 60%",
      ],
      challenges: [
        "Real-time messaging scalability",
        "Content moderation",
        "User retention",
      ],
      image: "/assets/images/orange.png",
      tags: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Marble Store",
      description:
        "Marble Store is taking bakery shopping to the next level! Custom cakes, easy ordering, and a sweet user experience.",
      detailedDescription:
        "A comprehensive e-commerce application for an online bakery specializing in custom marble cakes. The app features a visually appealing UI, real-time inventory management, order tracking, and personalized recommendations. Built with Flutter for cross-platform compatibility, Firebase for backend services and authentication, HealthKit integration for dietary tracking, and ML Kit for image recognition of cake designs.",
      outcomes: [
        "Increased online orders by 80%",
        "Improved customer retention by 45%",
        "Enhanced order accuracy",
      ],
      challenges: [
        "Cross-platform UI consistency",
        "Inventory synchronization",
        "Payment gateway integration",
      ],
      image: "/assets/images/marble.png",
      tags: ["Flutter", "Firebase", "HealthKit", "ML Kit"],
      githubUrl: "https://github.com",
      liveUrl: "https://marble.codenterprise.com/",
    },
  ];

  const [filter, setFilter] = useState("All");
  const categories = ["All", "Next.js", "React", "Mobile", "AI"];

  const filteredProjects = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Mobile")
      return (
        project.tags.includes("React Native") ||
        project.tags.includes("Flutter")
      );
    if (filter === "AI") return project.title.toLowerCase().includes("ai");
    return project.tags.includes(filter);
  });

  return (
    <PageTransition>
      <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto relative">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute top-1/4 right-1/4 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-1/4 left-1/3 w-40 h-40 bg-green-600/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute top-2/3 right-1/3 w-32 h-32 bg-yellow-600/10 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "4s" }}
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle
            title="My Projects"
            subtitle="A showcase of my latest work and technical achievements."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === cat
                  ? "bg-purple-600 text-white shadow-lg scale-105"
                  : "bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-purple-100 dark:hover:bg-purple-900/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </motion.div>

        {/* GitHub Stats Section */}
        <section className="mt-32">
          <SectionTitle
            title="Open Source & Stats"
            subtitle="My contributions to the developer community and GitHub activity."
          />
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-black p-10 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                GitHub Activity
              </h3>
              <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 group-hover:opacity-100 transition-opacity opacity-0" />
                <p className="text-gray-400 font-medium z-10 text-center px-6">
                  [GitHub Contribution Graph Placeholder]
                  <br />
                  <span className="text-sm opacity-60">
                    Visual representation of my daily coding activity.
                  </span>
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { label: "Repos", val: "50+" },
                  { label: "Stars", val: "100+" },
                  { label: "Commits", val: "2k+" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="text-center p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl"
                  >
                    <div className="text-xl font-bold text-purple-600">
                      {stat.val}
                    </div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Open Source Involvement
              </h3>
              {[
                {
                  name: "React Native Elements",
                  desc: "Contributed to UI component bug fixes and documentation improvements.",
                  date: "Oct 2024",
                },
                {
                  name: "Tailwind CSS Docs",
                  desc: "Translated key documentation sections to help the local community.",
                  date: "Aug 2024",
                },
                {
                  name: "Next.js Examples",
                  desc: "Submitted a new authentication template for the official examples repo.",
                  date: "Jun 2024",
                },
              ].map((os, i) => (
                <div
                  key={i}
                  className="p-6 bg-white dark:bg-black rounded-2xl border-l-4 border-purple-600 shadow-md"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                      {os.name}
                    </h4>
                    <span className="text-xs text-gray-400 font-bold uppercase">
                      {os.date}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{os.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
