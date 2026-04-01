"use client";

import { motion } from "framer-motion";
import { Code2, FolderGit2, Briefcase } from "lucide-react";

const stats = [
  {
    icon: <Briefcase className="w-6 h-6 text-primary" />,
    value: "2+",
    label: "Years Experience",
  },
  {
    icon: <FolderGit2 className="w-6 h-6 text-primary" />,
    value: "10+",
    label: "Projects Completed",
  },
  {
    icon: <Code2 className="w-6 h-6 text-primary" />,
    value: "15+",
    label: "Technologies Mastered",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">About Me</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-6"
          >
            <h3 className="text-2xl font-semibold">
              Transforming complex problems into elegant, scalable solutions.
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl font-light">
              I am a dedicated Frontend Developer from Egypt, passionate about building modern, responsive, and high-performance web applications.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed font-light">
              I specialize in React and Next.js, focusing on component-based architecture, clean code, and seamless user experiences.
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed font-light">
              I enjoy turning ideas into intuitive interfaces with a strong emphasis on performance, usability, and modern UI design. I thrive in fast-paced environments where continuous learning and innovation are key.            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className={`${i === 2 ? 'sm:col-span-2 lg:col-span-1 xl:col-span-2' : ''} glass p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 group`}
              >
                <div className="mb-4 p-3 bg-primary/10 rounded-full group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold mb-2 tracking-tighter">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
