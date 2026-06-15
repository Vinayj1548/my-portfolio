"use client"

import { motion } from "framer-motion"
import { achievements } from "@/data"
import { Trophy, Award, Target } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

const typeIcons = {
  hackathon: Trophy,
  certification: Target,
  award: Award,
}

export function AchievementsSection() {
  return (
    <section id="achievements" data-section="achievements" className="py-20 bg-card/30">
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
            <h2 className="text-4xl md:text-5xl font-bold">Achievements</h2>
            <p className="text-lg text-muted-foreground">
              Recognitions, certifications, and milestones
            </p>
          </motion.div>

          {/* Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
          >
            {achievements.map((achievement) => {
              const Icon = typeIcons[achievement.type]
              return (
                <motion.div
                  key={achievement.id}
                  className="p-6 rounded-lg bg-background border border-border/50 hover:border-primary/50 transition-all group"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <Icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {achievement.description}
                  </p>
                  <p className="text-xs text-muted-foreground font-medium">
                    {new Date(achievement.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                    })}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
