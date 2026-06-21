"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { projects } from "@/data"
import Image from "next/image"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
}

export function ProjectsSection() {
  const [selectedTech, setSelectedTech] = useState<string | null>(null)

  // Get all unique technologies
  const allTechs = Array.from(
    new Set(projects.flatMap((p) => p.technologies))
  ).sort()

  // Filter projects
  const filteredProjects = selectedTech
    ? projects.filter((p) => p.technologies.includes(selectedTech))
    : projects

  const featuredProjects = filteredProjects.filter((p) => p.featured)
  const otherProjects = filteredProjects.filter((p) => !p.featured)

  return (
    <section id="projects" data-section="projects" className="py-20 bg-gradient-to-b from-transparent via-card/20 to-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Header */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground">
              Explore my recent work and innovative solutions
            </p>
          </motion.div>

          {/* Technology Filter */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <p className="text-sm font-semibold text-muted-foreground">Filter by technology:</p>
            <div className="flex flex-wrap gap-2">
              <motion.button
                onClick={() => setSelectedTech(null)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-soft ${
                  selectedTech === null
                    ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/30"
                    : "bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary border border-primary/20"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                All
              </motion.button>
              {allTechs.map((tech) => (
                <motion.button
                  key={tech}
                  onClick={() => setSelectedTech(tech)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-soft ${
                    selectedTech === tech
                      ? "bg-gradient-to-r from-secondary to-tertiary text-secondary-foreground shadow-lg shadow-secondary/30"
                      : "bg-muted/50 hover:bg-secondary/10 text-muted-foreground hover:text-secondary border border-secondary/20"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tech}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Featured Projects */}
          {featuredProjects.length > 0 && (
            <motion.div className="space-y-8" variants={containerVariants}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AnimatePresence mode="sync">
                  {featuredProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-card to-muted/20 border border-primary/20 hover:border-secondary/40 transition-soft hover:shadow-2xl hover:shadow-primary/15"
                      variants={itemVariants}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      whileHover={{ y: -8 }}
                    >
                      {/* Image Placeholder */}
                      <div className="relative h-64 bg-gradient-to-br from-primary/10 via-secondary/10 to-tertiary/10 overflow-hidden">
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                          transition={{ duration: 15, repeat: Infinity }}
                        >
                          <Image
                            fill
                            preload={false}
                            loading="eager"
                            src={project.image}
                            alt={project.title}
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        </motion.div>
                        {project.featured && (
                          <motion.div
                            className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-full text-xs font-bold shadow-lg shadow-primary/30"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: index * 0.2, type: "spring" }}
                          >
                            ⭐ Featured
                          </motion.div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:from-secondary group-hover:to-tertiary transition-soft">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 group-hover:text-foreground transition-soft">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.slice(0, 3).map((tech, i) => (
                            <motion.span
                              key={tech}
                              className="px-3 py-1 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 text-primary text-xs font-semibold border border-primary/30 hover:border-primary/60 transition-soft"
                              whileHover={{ scale: 1.1 }}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-3 py-1 rounded-full bg-muted/50 text-muted-foreground text-xs font-medium">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>

                        {/* Links */}
                        <div className="flex gap-3">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 hover:bg-gradient-to-r hover:from-primary/20 hover:to-secondary/20 text-muted-foreground hover:text-primary transition-soft border border-primary/20 hover:border-primary/50 group/btn"
                          >
                            <Github size={16} className="group-hover/btn:rotate-12 transition-soft" /> Code
                          </a>
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 hover:from-primary/40 hover:to-secondary/40 text-primary hover:text-primary-foreground transition-soft border border-primary/40 hover:border-primary/70 group/btn"
                          >
                            <ExternalLink size={16} className="group-hover/btn:translate-x-1 transition-soft" /> Live
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <motion.div className="space-y-4" variants={containerVariants}>
              {otherProjects.length > 0 && (
                <h3 className="text-3xl font-bold bg-gradient-to-r from-secondary to-tertiary bg-clip-text text-transparent">
                  Other Projects
                </h3>
              )}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <AnimatePresence mode="sync">
                  {otherProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      className="card-hover p-6 rounded-2xl bg-gradient-to-br from-card to-muted/30 border border-secondary/20 hover:border-tertiary/40 group transition-soft hover:shadow-2xl hover:shadow-secondary/10"
                      variants={itemVariants}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      whileHover={{ y: -8 }}
                    >
                      <h4 className="text-lg font-bold mb-2 bg-gradient-to-r from-secondary to-tertiary bg-clip-text text-transparent group-hover:from-tertiary group-hover:to-primary transition-soft">
                        {project.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4 group-hover:text-foreground transition-soft">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 2).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 rounded-full bg-gradient-to-r from-secondary/20 to-tertiary/20 text-secondary text-xs font-semibold border border-secondary/30 hover:border-secondary/60 transition-soft"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 2 && (
                          <span className="px-2 py-1 rounded-full bg-muted/50 text-muted-foreground text-xs font-medium">
                            +{project.technologies.length - 2}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-muted/50 hover:bg-secondary/20 text-muted-foreground hover:text-secondary transition-soft border border-secondary/20 hover:border-secondary/50"
                          whileHover={{ scale: 1.15, rotate: 5 }}
                        >
                          <Github size={16} />
                        </motion.a>
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-muted/50 hover:bg-tertiary/20 text-muted-foreground hover:text-tertiary transition-soft border border-tertiary/20 hover:border-tertiary/50"
                          whileHover={{ scale: 1.15, rotate: -5 }}
                        >
                          <ExternalLink size={16} />
                        </motion.a>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {filteredProjects.length === 0 && (
            <motion.div
              className="text-center py-12"
              variants={itemVariants}
            >
              <p className="text-muted-foreground text-lg">
                No projects found for the selected technology.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
