import type {
  Project,
  Experience,
  Education,
  SkillCategory,
  Achievement,
} from "@/types";

export const projects: Project[] = [
  {
    id: "project-1",
    title: "svapp - Social Media Chat App",
    description:
      "A modern chat application with real-time messaging and multimedia support",
    longDescription:
      "svapp is a modern chat application designed for seamless communication. It features real-time messaging, multimedia sharing, and a user-friendly interface.",
    image: "/images/project-1.jpg",
    technologies: [
      "Next.js",
      "TypeScript",
      "Socket.IO",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
    github: "https://github.com/johndoe/taskflow",
    live: "https://taskflow-demo.vercel.app",
    featured: true,
  },

  // {
  //   id: "project-2",
  //   title: "gvapp - Government Jobs Portal Analyzer",
  //   description:
  //     "A web application that aggregates and analyzes government job postings",
  //   longDescription:
  //     "This project aggregates government job postings from various sources, providing users with insights and analytics on job trends, salaries, and requirements, helping job seekers make informed decisions.",
  //   image: "/images/project-2.jpg",
  //   technologies: [
  //     "Next.js",
  //     "TypeScript",
  //     "Node.js",
  //     "Express.js",
  //     "MongoDB",
  //     "JWT",
  //     "Python",
  //     "FastAPI",
  //     "Tailwind CSS",
  //     "Chart.js",
  //   ],
  //   github: "https://github.com/johndoe/analyticx",
  //   live: "https://analyticx-demo.vercel.app",
  //   featured: true,
  // },

  // {
  //   id: "project-3",
  //   title: "pvapp - Government Schemes Eligibility Checker",
  //   description:
  //     "A web application for checking eligibility for government schemes",
  //   longDescription:
  //     "pvapp helps users determine their eligibility for various government schemes based on their profile and criteria.",
  //   image: "/images/project-3.jpg",
  //   technologies: [
  //     "Next.js",
  //     "TypeScript",
  //     "Node.js",
  //     "Express.js",
  //     "MongoDB",
  //     "Redis",
  //     "JWT",
  //     "Python",
  //     "FastAPI",
  //     "Tailwind CSS",
  //     "Gemini API",
  //   ],
  //   github: "https://github.com/johndoe/codesync",
  //   live: "https://codesync-demo.vercel.app",
  //   featured: true,
  // },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "Personal Projects",
    position: "Independent Full-Stack Developer",
    duration: "2025 - Present",
    startDate: "2025-01",
    endDate: "Present",
    responsibilities: [
      "Built a real-time social media chat application using React, Node.js, Express.js, MongoDB, JWT Authentication, and Socket.IO.",
      "Developed secure REST APIs with CRUD operations, authentication, authorization, and real-time messaging features.",
      "Designed responsive and modern user interfaces using React, Next.js, Tailwind CSS, and TypeScript.",
      "Currently developing a Government Jobs Portal Analyzer to aggregate, analyze, and recommend government job opportunities.",
      "Building a Government Schemes Eligibility Checker to help users discover schemes and benefits they qualify for.",
      "Actively learning system design, scalable backend development, cloud deployment, and software engineering best practices.",
      "Seeking internship, freelance, and entry-level Software Engineering opportunities."
    ],
    logo: "/images/profile.jpg",
  },
];

export const education: Education[] = [
  {
    id: "edu-1",
    school: "REVA University",
    degree: "Bachelor of Science",
    field: "Physics , Chemistry and Mathematics",
    graduationYear: 2024,
    coursework: ["Physics", "Chemistry", "Mathematics", "Matplotlib", "Python"],
  },
  {
    id: "edu-2",
    school: "FreeCodeCamp",
    degree: "Professional Certification",
    field: "Javascript Algorithms and Data Structures",
    graduationYear: 2024,
    coursework: [
      "JavaScript",
      "Algorithms",
      "Data Structures",
      "Problem Solving",
    ],
  },
];

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 88 },
      { name: "MongoDB", level: 80 },
      { name: "Python/FastAPI", level: 75 },
    ],
  },
  {
    category: "DevOps & Tools",
    skills: [
      { name: "AWS", level: 75 },
      { name: "GitHub Actions", level: 85 },
      { name: "Git", level: 95 },
      { name: "Linux", level: 70 },
    ],
  },
  {
    category: "Other",
    skills: [
      { name: "System Design", level: 80 },
      { name: "DSA - C++", level: 70},
      { name: "REST APIs", level: 90 },
      { name: "Testing", level: 85 },
      { name: "Agile", level: 88 },
      { name: "Problem Solving", level: 92 },
    ],
  },
];

export const achievements: Achievement[] = [
  {
    id: "ach-1",
    title: "Tech Excellence Award REVA University",
    description: "Recognized for innovative technical contributions",
    date: "2024-12",
    type: "award",
  },
  {
    id: "ach-2",
    title: "Open Source Contributor",
    description: "Collaborated on multiple open source projects",
    date: "2026-11",
    type: "award",
  },
];


