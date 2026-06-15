"use client"

import { motion } from "framer-motion"
import { Code, Zap, Users, Globe } from "lucide-react"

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

export function AboutSection() {
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, well-structured code following best practices",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimizing applications for speed and efficiency",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working effectively with teams to deliver excellent products",
    },
    {
      icon: Globe,
      title: "Full Stack",
      description: "Comfortable working across frontend and backend",
    },
  ]

  return (
    <section id="about" data-section="about" className="py-20 bg-gradient-to-b from-card/40 to-transparent">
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
            <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              I&apos;m a passionate full-stack developer with 1+ year of experience building web applications.
            </p>
          </motion.div>

          {/* Bio */}
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" variants={itemVariants}>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I started my journey in web development with a curiosity about how things work on the
                internet. Today, I&apos;m a full-stack developer with a passion for building clean, efficient
                applications that make a difference.
              </p>
              <p>
                My expertise spans across modern frontend frameworks like React and Next.js, backend
                technologies including Node.js and Express, and cloud platforms like AWS. I love the
                challenge of solving complex problems and continuously learning new technologies.
              </p>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Beyond coding, I&apos;m passionate about open-source contributions, learning from other developers,
                and sharing knowledge with the community. When I&apos;m not coding, you can find me gardening, or enjoying the nature.
              </p>
              <p>
                I&apos;m always eager to collaborate on interesting projects and help people build amazing products.
                Let&apos;s connect and create something great together!
              </p>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants}>
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  className="p-6 rounded-lg bg-background border border-border/50 hover:border-primary/50 transition-all group"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <Icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
