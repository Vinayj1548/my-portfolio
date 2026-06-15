"use client"

import { motion } from "framer-motion"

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

export const technologies = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "AWS",
  "GraphQL",
  "Prisma",
  "Tailwind CSS",
  "Framer Motion",
]

export function TechStackSection() {
  return (
    <section className="py-20 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Header */}
          <motion.div className="space-y-4 text-center" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold">Tech Stack</h2>
            <p className="text-lg text-muted-foreground">
              Technologies I work with daily
            </p>
          </motion.div>

          {/* Marquee */}
          <motion.div
            className="relative overflow-hidden rounded-lg bg-background border border-border/50 py-8"
            variants={itemVariants}
          >
            <motion.div
              className="flex gap-4 whitespace-nowrap"
              animate={{ x: [0, -1000] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...technologies, ...technologies].map((tech, index) => (
                <div
                  key={index}
                  className="px-6 py-3 rounded-lg bg-muted hover:bg-primary/10 transition-colors flex-shrink-0 font-medium text-sm"
                >
                  {tech}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
