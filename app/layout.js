import { Inter, Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";
import { ThemeProvider } from 'next-themes';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { AnimatePresence } from 'framer-motion';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  title: "Rehan Khan - MERN Stack Developer | Professional Portfolio",
  description:
    "Professional portfolio of Rehan Khan, a skilled MERN Stack Developer specializing in React, Next.js, Node.js, and MongoDB. Building exceptional, scalable digital experiences with modern web technologies.",
  keywords: [
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Expert",
    "Node.js Developer",
    "MongoDB",
    "Web Development",
    "Frontend Developer",
    "Backend Developer",
    "JavaScript Developer",
    "TypeScript",
    "Portfolio",
    "Rehan Khan",
  ],
  authors: [{ name: "Rehan Khan" }],
  creator: "Rehan Khan",
  publisher: "Rehan Khan",
  openGraph: {
    title: "Rehan Khan - Professional MERN Stack Developer",
    description:
      "Explore the professional portfolio of Rehan Khan, showcasing innovative web applications built with React, Next.js, Node.js, and MongoDB.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rehan Khan - MERN Stack Developer",
    description: "Professional portfolio showcasing innovative web development projects",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} ${spaceGrotesk.variable} font-sans bg-white text-black dark:bg-black dark:text-white min-h-screen relative overflow-x-hidden`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true}>
          <div className="relative min-h-screen">
            {/* Animated Background */}
            <div className="fixed inset-0 z-0">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20 animate-gradient-bg" />
              
              {/* Floating Particles - Static positions to avoid Math.random issue */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '60px', height: '60px', top: '10%', left: '15%', animationDuration: '12s', animationDelay: '0s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '40px', height: '40px', top: '25%', left: '80%', animationDuration: '15s', animationDelay: '2s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '80px', height: '80px', top: '70%', left: '20%', animationDuration: '10s', animationDelay: '1s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '50px', height: '50px', top: '45%', left: '60%', animationDuration: '13s', animationDelay: '3s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '70px', height: '70px', top: '85%', left: '70%', animationDuration: '11s', animationDelay: '4s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '30px', height: '30px', top: '5%', left: '50%', animationDuration: '14s', animationDelay: '0.5s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '90px', height: '90px', top: '30%', left: '5%', animationDuration: '9s', animationDelay: '2.5s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '45px', height: '45px', top: '65%', left: '90%', animationDuration: '16s', animationDelay: '1.5s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '55px', height: '55px', top: '40%', left: '35%', animationDuration: '12s', animationDelay: '3.5s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '35px', height: '35px', top: '75%', left: '40%', animationDuration: '10s', animationDelay: '2.8s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '65px', height: '65px', top: '15%', left: '75%', animationDuration: '13s', animationDelay: '0.8s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '75px', height: '75px', top: '55%', left: '25%', animationDuration: '11s', animationDelay: '4.2s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '42px', height: '42px', top: '90%', left: '55%', animationDuration: '14s', animationDelay: '1.2s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '85px', height: '85px', top: '20%', left: '30%', animationDuration: '9s', animationDelay: '3.8s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '52px', height: '52px', top: '60%', left: '70%', animationDuration: '15s', animationDelay: '2.2s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '38px', height: '38px', top: '10%', left: '90%', animationDuration: '12s', animationDelay: '4.5s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '78px', height: '78px', top: '50%', left: '5%', animationDuration: '10s', animationDelay: '1.8s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '48px', height: '48px', top: '80%', left: '85%', animationDuration: '13s', animationDelay: '3.2s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '68px', height: '68px', top: '35%', left: '45%', animationDuration: '11s', animationDelay: '0.3s' }} />
                <div className="absolute rounded-full bg-purple-500/10 animate-float" style={{ width: '58px', height: '58px', top: '25%', left: '65%', animationDuration: '14s', animationDelay: '2.7s' }} />
              </div>
              
              {/* Pulsing Circles */}
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }} />
            </div>
            
            <Navbar />
            <ThemeToggle />
            <AnimatePresence mode="wait">
              {children}
            </AnimatePresence>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
