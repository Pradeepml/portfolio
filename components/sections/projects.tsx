"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, Folder } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "GovTrack",
    description:
      "A blockchain-based fund tracking system enabling transparent tracking of government fund allocation with smart contracts for immutability and accountability.",
    tech: ["Solidity", "JavaScript", "Blockchain", "Smart Contracts"],
    github: "https://github.com/Pradeepml",
    live: null,
    featured: true,
  },
  {
    title: "Patient Management System",
    description:
      "Healthcare application extracting prescription data using OCR technology and managing patient records efficiently with a clean user interface.",
    tech: ["Flutter", "Dart", "Tesseract OCR", "Supabase"],
    github: "https://github.com/Pradeepml",
    live: null,
    featured: true,
  },
  {
    title: "Online Examination System",
    description:
      "Feature-rich examination platform with role-based dashboards for administrators, teachers, and students, including automated grading and result analytics.",
    tech: ["PHP", "MySQL", "HTML/CSS", "JavaScript"],
    github: "https://github.com/Pradeepml",
    live: null,
    featured: true,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-sm text-muted-foreground">03.</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Featured Projects
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-foreground/20 rounded-full" />
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-foreground/20 hover:-translate-y-1"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <Folder className="h-10 w-10 text-muted-foreground" />
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground transition-colors hover:text-foreground"
                      aria-label="GitHub Repository"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground transition-colors hover:text-foreground"
                      aria-label="Live Demo"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <h3 className="mt-6 text-lg font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                {project.title}
              </h3>
              <p className="mt-3 flex-grow text-sm text-muted-foreground leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border px-3 py-1 text-xs font-mono text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Button asChild variant="outline" size="lg">
            <a href="https://github.com/Pradeepml" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              View More on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
