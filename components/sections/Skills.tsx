"use client";

import { motion } from "framer-motion";
import {
  Blocks,
  FileCode2,
  Paintbrush,
  Terminal,
  Database,
  Smartphone,
  GitBranch,
  Globe,
  Settings,
} from "lucide-react";

const skills = [
  { name: "React", icon: <Blocks className="w-8 h-8" /> },
  { name: "Next.js", icon: <Globe className="w-8 h-8" /> },
  { name: "JavaScript", icon: <Terminal className="w-8 h-8" /> },
  { name: "Tailwind CSS", icon: <Paintbrush className="w-8 h-8" /> },
  { name: "HTML5", icon: <FileCode2 className="w-8 h-8" /> },
  { name: "CSS3", icon: <Settings className="w-8 h-8" /> },
  { name: "Git & GitHub", icon: <GitBranch className="w-8 h-8" /> },
  { name: "API Integration", icon: <Database className="w-8 h-8" /> },
  { name: "Responsive Design", icon: <Smartphone className="w-8 h-8" /> },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
           className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Technical Skills</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My versatile toolkit enables me to build any type of web application required by modern businesses.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-6"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10 flex flex-col items-center text-center gap-4">
                <div className="text-muted-foreground group-hover:text-primary transition-colors duration-300">
                  {skill.icon}
                </div>
                <h3 className="font-semibold text-foreground tracking-tight">{skill.name}</h3>
              </div>
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 transition-colors duration-300 rounded-2xl" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
