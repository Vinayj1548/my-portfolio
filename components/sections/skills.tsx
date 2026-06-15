"use client";

import { motion } from "framer-motion";
import { skills } from "@/data";
import "devicon/devicon.min.css"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const techStack = [
  { name: "React", icon: "devicon-react-original colored" },
  { name: "Next.js", icon: "devicon-nextjs-original-wordmark" },
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  { name: "Node.js", icon: "devicon-nodejs-plain colored" },
  { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "Docker", icon: "devicon-docker-plain colored" },
  { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
  { name: "GraphQL", icon: "devicon-graphql-plain colored" },
  { name: "REST APIs", icon: "devicon-fastapi-plain colored" },
  { name: "TailwindCSS", icon: "devicon-tailwindcss-plain colored" },
  { name: "Git", icon: "devicon-git-plain colored" },
];

export function SkillsSection() {
  return (
    <section id="skills" data-section="skills" className="py-20 bg-card/30">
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
            <h2 className="text-4xl md:text-5xl font-bold">
              Skills & Expertise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Technologies and tools I&apos;ve mastered over my development
              career
            </p>
          </motion.div>

          {/* Skills by Category */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
          >
            {skills.map((category) => (
              <motion.div
                key={category.category}
                className="space-y-6"
                variants={itemVariants}
              >
                <h3 className="text-2xl font-bold text-primary">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <motion.div
                        className="w-full h-2 bg-muted rounded-full overflow-hidden"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                      >
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                      </motion.div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            className="p-8 rounded-lg bg-background border border-border/50"
            variants={itemVariants}
          >
            <h3 className="text-xl font-bold mb-6">Tech Stack Overview</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {techStack.map((tech) => (
                <motion.div
                  key={tech.name}
                  className="flex flex-col items-center justify-center gap-3 px-4 py-5 rounded-lg bg-muted hover:bg-primary/10 border border-border/50 hover:border-primary/50 transition-all cursor-default"
                  whileHover={{
                    scale: 1.05,
                    y: -5,
                  }}
                >
                  <i className={`${tech.icon} text-4xl`} aria-hidden="true" />

                  <span className="text-sm font-medium text-center">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
