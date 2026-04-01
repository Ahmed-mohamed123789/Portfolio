"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, Briefcase } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10">
      {/* Background Anime Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50 dark:opacity-20 animate-glow pointer-events-none" />

      <div className="container px-4 md:px-6 z-10 mx-auto max-w-5xl flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 flex flex-col items-center"
        >
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary backdrop-blur-sm mb-4">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
            Available for new opportunities
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight">
            Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400">Ahmed.</span>
          </h1>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-muted-foreground max-w-3xl leading-snug tracking-tight">
            Frontend Developer <span className="hidden sm:inline">|</span><br className="sm:hidden"/> React & Next.js Specialist
          </h2>

          <p className="mx-auto max-w-[700px] text-lg sm:text-xl text-muted-foreground/80 leading-relaxed font-light mt-4">
            I am a passionate Frontend Developer specializing in React and Next.js, focused on building modern, responsive, and high-performance web applications.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto"
          >
            <Link
              href="#projects"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-4 px-8 font-medium bg-primary text-primary-foreground shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.5)] w-full sm:w-auto text-lg"
            >
              <span className="relative z-10 flex items-center">
                View Projects
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            
            <div className="flex w-full sm:w-auto gap-4">
              <Link
                href="#contact"
                className="group flex flex-1 sm:flex-none items-center justify-center rounded-full glass px-8 py-4 font-medium transition-all hover:bg-white/10 dark:hover:bg-white/5 hover:scale-105"
              >
                <Briefcase className="mr-2 h-5 w-5" />
                Hire Me
              </Link>
              
              <a
                href="https://flowcv.com/resume/p07fjo8bsklt"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 sm:flex-none items-center justify-center rounded-full glass px-8 py-4 font-medium transition-all hover:bg-white/10 dark:hover:bg-white/5 hover:scale-105"
              >
                <Download className="mr-2 h-5 w-5" />
                Resume
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent"></div>
      </motion.div>
    </section>
  );
}
