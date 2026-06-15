"use client"

import { motion } from "framer-motion"
import { ArrowRight, Download, Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SOCIAL_LINKS } from "@/constants"
import Image from "next/image"
import profilePic from "@/public/images/photo.jpeg"


const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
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

export function HeroSection() {
  return (
    <section id="home" data-section="home" className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="space-y-2">
              <motion.h1
                className="text-5xl md:text-7xl font-bold leading-tight"
                variants={itemVariants}
              >
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent animate-shimmer">
                  Vinay Jangid
                </span>
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-muted-foreground font-semibold"
                variants={itemVariants}
              >
                Full Stack Developer & Creative Problem Solver
              </motion.p>
            </div>

            <motion.p
              className="text-lg text-muted-foreground leading-relaxed max-w-lg transition-smooth"
              variants={itemVariants}
            >
              I build full stack web applications and delightful user experiences. Passionate about modern
              technologies and clean code.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div className="flex flex-wrap gap-4 pt-4" variants={itemVariants}>
              <a href="#projects">
                <Button className="btn-royal-primary gap-2 px-8 py-6 text-base">
                  View My Work <ArrowRight size={18} />
                </Button>
              </a>
              <a href={SOCIAL_LINKS.resume} download>
                <Button
                  variant="outline"
                  className="border-primary/30 hover:border-secondary hover:bg-secondary/10  transition-soft gap-2 px-8 py-6 text-base"
                >
                  <Download size={18} /> Resume
                </Button>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div className="flex gap-4 pt-4" variants={itemVariants}>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-muted-foreground hover:text-primary transition-soft hover:scale-125 hover:shadow-lg hover:shadow-primary/30 group"
              >
                <Github size={20} className="group-hover:animate-bounce-gentle" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-gradient-to-br from-secondary/10 to-tertiary/10 text-muted-foreground hover:text-secondary transition-soft hover:scale-125 hover:shadow-lg hover:shadow-secondary/30 group"
              >
                <Linkedin size={20} className="group-hover:animate-bounce-gentle" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-gradient-to-br from-tertiary/10 to-primary/10 text-muted-foreground hover:text-tertiary transition-soft hover:scale-125 hover:shadow-lg hover:shadow-tertiary/30 group"
              >
                <Twitter size={20} className="group-hover:animate-bounce-gentle" />
              </a>
            </motion.div>
          </motion.div>

          {/* Image Placeholder */}
          <motion.div
            className="relative h-96 md:h-full"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/15 to-tertiary/20 rounded-3xl blur-3xl animate-pulse" />
            <motion.div
              className="relative h-full rounded-3xl bg-gradient-to-br from-card via-card to-muted/20 border border-primary/20 flex items-center justify-center overflow-hidden group transition-soft hover:border-secondary/40 hover:shadow-2xl hover:shadow-primary/10"
              whileHover={{
                boxShadow: "0 20px 40px rgba(168, 85, 247, 0.15)",
              }}
            >
              <div className="text-center">
                <motion.div
                  className="text-muted-foreground mt-6 text-lg font-medium opacity-60 group-hover:opacity-100 transition-soft"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Image
                    src={profilePic}
                    alt="Profile Image"
                    width={800}
                    className="object-cover h-full w-full rounded-3xl"
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
