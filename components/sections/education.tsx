"use client"

import { motion } from "framer-motion"
import { education } from "@/data"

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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8 },
  },
}

export function EducationSection() {
  return (
    <section id="education" data-section="education" className="py-20">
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
            <h2 className="text-4xl md:text-5xl font-bold">Education</h2>
            <p className="text-lg text-muted-foreground">
              My educational background and continuous learning journey
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                className="relative pl-8 sm:pl-32"
                variants={itemVariants}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-primary bg-background ${
                    index === 0 ? "ring-4 ring-primary/30" : ""
                  }`}
                />

                {/* Timeline line */}
                {index !== education.length - 1 && (
                  <div className="absolute left-2 top-6 w-0.5 h-24 bg-gradient-to-b from-primary/50 to-transparent" />
                )}

                {/* Content */}
                <motion.div
                  className="p-6 rounded-lg bg-muted/50 border border-border/50 hover:border-primary/50 transition-all"
                  whileHover={{ y: -5 }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-bold">{edu.school}</h3>
                      <p className="text-primary font-semibold">{edu.degree}</p>
                      <p className="text-muted-foreground">{edu.field}</p>
                    </div>
                    <span className="text-sm font-semibold text-muted-foreground whitespace-nowrap">
                      {edu.graduationYear}
                    </span>
                  </div>

                  {edu.coursework.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <p className="text-sm font-semibold mb-2">Relevant Coursework:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
