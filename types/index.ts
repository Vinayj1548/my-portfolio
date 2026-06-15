export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  technologies: string[]
  github: string
  live: string
  featured: boolean
}

export interface Experience {
  id: string
  company: string
  position: string
  duration: string
  startDate: string
  endDate: string
  responsibilities: string[]
  logo: string
}

export interface Education {
  id: string
  school: string
  degree: string
  field: string
  graduationYear: number
  coursework: string[]
}

export interface Skill {
  name: string
  level: number
}

export interface SkillCategory {
  category: string
  skills: Skill[]
}

export interface Achievement {
  id: string
  title: string
  description: string
  date: string
  type: "hackathon" | "certification" | "award"
}

export interface Testimonial {
  id: string
  name: string
  position: string
  company: string
  avatar: string
  content: string
}
