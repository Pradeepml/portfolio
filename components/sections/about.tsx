"use client"

import { motion } from "framer-motion"
import { MapPin, GraduationCap, Code, Sparkles } from "lucide-react"

const highlights = [
  {
    icon: MapPin,
    label: "Location",
    value: "Mangalore, Karnataka",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.E. Computer Science",
  },
  {
    icon: Code,
    label: "Focus",
    value: "Full Stack Development",
  },
  {
    icon: Sparkles,
    label: "Interest",
    value: "Blockchain & AI/ML",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-sm text-muted-foreground">01.</span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            About Me
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-foreground/20 rounded-full" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground leading-relaxed">
              Hello! I&apos;m Pradeep, a passionate software developer with a keen interest 
              in building digital experiences that make a difference. My journey in 
              programming started during my early college days, and I&apos;ve been hooked ever since.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently, I&apos;m pursuing my Bachelor&apos;s degree in Computer Science at{" "}
              <span className="font-medium text-foreground">
                Sahyadri College of Engineering and Management
              </span>
              . I love exploring new technologies and applying them to solve real-world problems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me exploring blockchain technology, 
              experimenting with machine learning models, or contributing to open-source projects. 
              I believe in continuous learning and pushing the boundaries of what&apos;s possible with code.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-foreground/20 hover:shadow-sm"
              >
                <item.icon className="h-6 w-6 text-muted-foreground transition-colors group-hover:text-foreground" />
                <p className="mt-4 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 font-medium text-foreground">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
