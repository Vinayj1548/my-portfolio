"use client"

import { motion } from "framer-motion"
import { experiences } from "@/data"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

export function ExperienceSection() {
  return (
    <section
      id="experience"
      data-section="experience"
      className="py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Header */}
          <motion.div
            className="space-y-4"
            variants={itemVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold">
              Experience
            </h2>

            <p className="text-lg text-muted-foreground max-w-3xl">
              Building real-world applications through self-driven projects
              while continuously learning modern software engineering and
              full-stack development.
            </p>
          </motion.div>

          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl bg-muted/50 border border-border/50 hover:border-primary/50 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold">
                    {exp.position}
                  </h3>

                  <p className="text-primary font-semibold mt-1">
                    {exp.company}
                  </p>
                </div>

                <span className="text-sm font-medium text-muted-foreground">
                  {exp.duration}
                </span>
              </div>

              <div className="space-y-3 mb-8">
                {exp.responsibilities.map((item, index) => (
                  <div
                    key={index}
                    className="flex gap-3"
                  >
                    <span className="text-primary mt-1">
                      →
                    </span>

                    <span className="text-muted-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                {[
                  "Open to Opportunities",
                  "Full-Stack Development",
                  "MERN Stack",
                  "Software Engineering",
                  "React",
                  "Node.js",
                  "MongoDB",
                  "Next.js",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}