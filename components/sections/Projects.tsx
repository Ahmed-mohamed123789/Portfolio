"use client";

import { motion } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import Image from "next/image";
const projects = [
  {
    title: "E-commerce Website",
    description: "A full-featured modern e-commerce platform with a dynamic product catalog, shopping cart, and seamless checkout experience.",
    techStack: ["React", "Tailwind CSS"],
    liveUrl: "https://e-commors2.vercel.app/",
    githubUrl: "https://github.com/Ahmed-mohamed123789/E-commors2.git",
    gradient: "from-blue-500/20 via-indigo-500/20 to-purple-500/20",
    // borderGlow: "group-hover:shadow-[0_0_3 0px_-5px_var(--color-indigo-500)]"
    image: "/images/ecommerce.png"   // 👈 ده الجديد

  },
  {
    title: "Restaurant Digital Menu",
    description: "An elegant interactive digital menu for a restaurant showcasing categories, beautiful imagery, and smooth filtering functionality.",
    techStack: ["HTML", "CSS", "JavaScript", "jQuery"],
    liveUrl: "https://ahmed-mohamed123789.github.io/Sharm-El-Sheikh-Restaurant-Menu-Digital-Menu-Design/",
    githubUrl: "https://github.com/Ahmed-mohamed123789/Sharm-El-Sheikh-Restaurant-Menu-Digital-Menu-Design",
    gradient: "from-orange-500/20 via-red-500/20 to-rose-500/20",
    image: "/images/menu.png"   // 👈 ده الجديد
  },
  {
    title: "Movie App",
    description: "A cinematic movie browsing application offering the latest releases, trending films, and deep details about any movie.",
    techStack: ["React", "Tailwind CSS"],
    liveUrl: "https://movie-swart-pi.vercel.app/",
    githubUrl: "https://github.com/Ahmed-mohamed123789/movie.git",
    gradient: "from-fuchsia-500/20 via-pink-500/20 to-rose-500/20",
    image: "/images/movie.png"   // 👈 ده الجديد
  },
  {
    title: "Weather App",
    description: "A fast, accurate lightweight weather application providing real-time forecasts and conditions with a clean, intuitive layout.",
    techStack: ["HTML", "Bootstrap", "JavaScript"],
    liveUrl: "https://ahmed-mohamed123789.github.io/weather-project/",
    githubUrl: "https://github.com/Ahmed-mohamed123789/weather-project/",
    gradient: "from-cyan-500/20 via-sky-500/20 to-blue-500/20",
    image: "/images/weather.png"   // 👈 ده الجديد
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container px-4 md:px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured Projects</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A curated selection of my recent frontend development work, designed for performance and excellent user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group flex flex-col overflow-hidden rounded-2xl bg-card border border-border/50  transition-all duration-500 hover:border-primary/50 relative ${project.borderGlow}`}
            >
              {/* Project Abstract Visual (replaces image) */}
              <div className="h-56 w-full relative overflow-hidden border-b border-border/50">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col flex-grow p-6 sm:p-8 z-10 bg-card">
                <h3 className="text-2xl font-bold tracking-tight mb-3 group-hover:text-primary transition-colors">{project.title}</h3>

                <p className="text-muted-foreground mb-6 line-clamp-3 flex-grow font-light leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md bg-secondary/80 px-2.5 py-1 text-xs font-semibold text-secondary-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-lg bg-primary text-primary-foreground h-11 px-4 text-sm font-medium transition-all hover:bg-primary/90 hover:scale-[1.02] shadow-[0_0_20px_-10px_rgba(255,255,255,0.2)]"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg border border-border bg-transparent h-11 px-4 text-sm font-medium transition-all hover:bg-secondary hover:text-secondary-foreground hover:scale-[1.02]"
                  >
                    <GitBranch className="mr-2 h-4 w-4" />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
