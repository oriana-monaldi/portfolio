"use client"
import { SectionBackgroundText } from "./section-background-text";

import { useState } from "react"
import Image from "next/image"
import { ArrowDown, ArrowUp, MonitorSmartphone, Network, PersonStanding, type LucideIcon } from "lucide-react"
import styles from "./skills.module.css"

type Skill = [name: string, logo: string | LucideIcon]

const frontend: Skill[] = [
  ["React", "react"],
  ["Next.js", "nextjs"],
  ["TypeScript", "typescript"],
  ["JavaScript", "javascript"],
  ["HTML", "html5"],
  ["React Native", "react"],
  ["Kotlin", "kotlin"],
  ["Web Accessibility", PersonStanding],
]

const backend: Skill[] = [
  ["Python", "python"],
  ["Golang", "go"],
  ["REST APIs", Network],
  ["PostgreSQL", "postgresql"],
  ["MySQL", "mysql"],
  ["MongoDB", "mongodb"],
  ["Firebase", "firebase"],
]

const design: Skill[] = [
  ["Figma", "figma"],
  ["Tailwind CSS", "tailwindcss"],
  ["Sass", "sass"],
  ["CSS Modules", "cssmodules"],
  ["Responsive Design", MonitorSmartphone],
]

const tools: Skill[] = [
  ["Postman", "postman"],
  ["Azure", "azure"],
  ["Docker", "docker"],
  ["Linux", "linux"],
  ["Git", "git"],
  ["GitHub", "github"],
  ["Jira", "jira"],
]

const categories = [
  { title: "Frontend & Mobile", skills: frontend },
  { title: "Backend & Databases", skills: backend },
  { title: "Design & Styling", skills: design },
  { title: "Tools & Infrastructure", skills: tools },
]

const rows = [[...frontend, ...design], [...backend, ...tools]]

function SkillList({ skills, duplicate = false }: { skills: Skill[]; duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate} className={styles.list}>
      {skills.map(([name, Logo]) => (
        <li key={name} className="text-sm font-medium text-secondary-foreground">
          {typeof Logo === "string" ? (
            <Image src={`/skills/${Logo}.svg`} width={48} height={48} alt="" loading="eager" />
          ) : (
            <Logo aria-hidden="true" className="text-primary" strokeWidth={1.6} />
          )}
          {name}
        </li>
      ))}
    </ul>
  )
}

export function Skills() {
  const [expanded, setExpanded] = useState(false)
  const Arrow = expanded ? ArrowUp : ArrowDown

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
          Habilidades
        </h2>
        <p className="text-muted-foreground mb-12 text-lg">
          Tecnologías y herramientas que domino
        </p>

        <div id="skills-view" className="relative isolate scroll-mt-24">
          <SectionBackgroundText text="TECNOLOGÍAS" />
          {expanded ? (
            <div className={styles.grid}>
              {categories.map(({ title, skills }) => (
                <div key={title}>
                  <h3 className="mb-7 text-center text-lg font-semibold text-primary">{title}</h3>
                  <SkillList skills={skills} />
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.carousel}>
              {rows.map((skills, index) => (
                <div className={styles.row} key={index}>
                  <div className={styles.track} style={{ animationDuration: `${skills.length * 4}s` }}>
                    <SkillList skills={skills} />
                    <SkillList skills={skills} duplicate />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <button
          type="button"
          aria-controls="skills-view"
          aria-expanded={expanded}
          onClick={() => {
            setExpanded(!expanded)
            requestAnimationFrame(() => {
              document.getElementById("skills-view")?.scrollIntoView({
                block: "start",
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              })
            })
          }}
          className="mx-auto mt-10 flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-primary hover:underline underline-offset-4"
        >
          {expanded ? "Volver al carrusel" : "Ver todas las tecnologías"}
          <Arrow size={16} aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
