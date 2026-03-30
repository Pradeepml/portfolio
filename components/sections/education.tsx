"use client"

import { motion } from "framer-motion"
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react"

const education = [
  {
    degree: "Bachelor of Engineering",
    field: "Computer Science & Engineering",
    school: "Sahyadri College of Engineering and Management",
    location: "Mangalore, Karnataka",
    period: "2022 - 2026",
    status: "Currently Pursuing",
    highlights: [
      "Focus on Full Stack Development",
      "Blockchain Technology Research",
      "Machine Learning Projects",
      "Active in Tech Communities",
    ],
  },
]

const achievements = [
  "Developed blockchain-based government fund tracking system",
  "Built healthcare app with OCR prescription extraction",
  "Created comprehensive online examination platform",
  "Active contributor to open-source projects",
]

export function EducationSection() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-sm text-muted-foreground">04.</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Education
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-foreground/20 rounded-full" />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Education Card */}
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-xl border border-border bg-card p-8"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted">
                  <GraduationCap className="h-6 w-6 text-foreground" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 font-medium text-muted-foreground">
                    {edu.field}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <p className="font-medium text-foreground">{edu.school}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {edu.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {edu.period}
                  </span>
                </div>
                <span className="inline-block rounded-full border border-foreground/20 bg-muted px-3 py-1 text-xs font-medium text-foreground">
                  {edu.status}
                </span>
              </div>

              <div className="mt-6 border-t border-border pt-6">
                <p className="mb-3 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Highlights
                </p>
                <ul className="space-y-2">
                  {edu.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-foreground/50" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}

          {/* Achievements Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-xl border border-border bg-card p-8"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-muted">
                <Award className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Achievements
                </h3>
                <p className="mt-1 text-muted-foreground">
                  Notable accomplishments and projects
                </p>
              </div>
            </div>

            <ul className="mt-8 space-y-4">
              {achievements.map((achievement, index) => (
                <motion.li
                  key={achievement}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-foreground" />
                  <span className="text-muted-foreground leading-relaxed">
                    {achievement}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
