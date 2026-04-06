'use client';

import SectionTitle from '../SectionTitle';
import ProjectCard from '../ProjectCard';

export default function Projects() {
  const projects = [
    {
      title: "Code Enterprises",
      description:
        "Code Enterprises is doing great work in delivering clean, scalable, and modern digital solutions. Impressive execution and attention to detail",
      image: "/assets/images/codenterprise.png",
      tags: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
      githubUrl: "https://github.com",
      liveUrl: "https://www.codenterprise.com/",
    },

    {
      title: "AI Resume Maker",
      description:
        "A collaborative task management application with real-time updates, team collaboration, and project tracking.",
      image: "/assets/images/resume.png",
      tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "AI Video Resume Maker",
      description:
        "AI Video Resume Maker is a smart and innovative solution that modernizes the hiring process. Great use of AI to help candidates stand out.",
      image: "/assets/images/video.png",
      tags: ["Vue.js", "Express", "Redis", "Chart.js"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Human Resource Management",
      description:
        "Impressed by the work on HRM at ikmal.sa — effective HR management is the backbone of any successful organization. Keep empowering teams.",
      image: "/assets/images/hrm-dashboard.png",
      tags: ["React Native", "OpenWeather API", "Redux"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Orange Buddies",
      description:
        "Orange Buddies is doing a great job! Excited to see innovative ideas and creative solutions coming from your platform. Keep it up.",
      image: "/assets/images/orange.png",
      tags: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
    },
    {
      title: "Marble Store",
      description:
        "Marble Store is taking bakery shopping to the next level! Custom cakes, easy ordering, and a sweet user experience.",
      image: "/assets/images/marble.png",
      tags: ["Flutter", "Firebase", "HealthKit", "ML Kit"],
      githubUrl: "https://github.com",
      liveUrl: "http://localhost:3000/",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="My Projects"
          subtitle="Explore some of my recent work and side projects"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
