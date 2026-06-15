"use client"

import { motion } from "framer-motion"
import { Github, Flame, BarChart3 } from "lucide-react"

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

export function GitHubStatsSection() {
  const stats = [
    {
      icon: BarChart3,
      label: "GitHub Contributions",
      value: "3",
      placeholder: "Contributions this year",
    },
    {
      icon: Flame,
      label: "Current Streak",
      value: "10",
      placeholder: "Days",
    },
    {
      icon: Github,
      label: "Public Repositories",
      value: "4",
      placeholder: "Open Source Projects",
    },
  ]

  return (
    <section className="py-20">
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
            <h2 className="text-4xl md:text-5xl font-bold">GitHub Activity</h2>
            <p className="text-lg text-muted-foreground">
              My contributions and activity on GitHub
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={containerVariants}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={index}
                  className="p-8 rounded-lg bg-muted/50 border border-border/50 hover:border-primary/50 transition-all text-center group"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <Icon className="w-10 h-10 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold mb-1">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.placeholder}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
