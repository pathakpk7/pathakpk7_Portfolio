"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  MapPin,
  Rocket,
  School,
  Settings,
  Sparkles,
  User,
} from "lucide-react"

import { Container, SectionWrapper } from "@/components/layout"
import ScrollStack, { ScrollStackItem } from "@/components/ui/scroll-stack"
import { cn } from "@/lib/utils"
import { aboutData } from "@/data/about"

/* =========================================================
   EDUCATION & ABOUT CARD DATA
   ========================================================= */

interface EducationCardData {
  id: string
  label: string
  title: string
  field: string
  institution: string
  location: string
  period: string
  score: string
  description: string
  accent: "blue" | "purple"
  isCurrent?: boolean
  icon: React.ComponentType<{ className?: string }>
}

const educationCards: EducationCardData[] = [
  {
    id: "btech",
    label: "B.Tech",
    title: "B.Tech",
    field: "Computer Science Engineering",
    institution: "United Institute of Technology",
    location: "Prayagraj",
    period: "2024 – Present",
    score: "77.4%",
    description:
      "Building expertise in software development, data structures, databases, cybersecurity, AI/ML, and modern full-stack technologies.",
    accent: "purple",
    isCurrent: true,
    icon: GraduationCap,
  },
  {
    id: "diploma",
    label: "Diploma",
    title: "Diploma",
    field: "Mechanical Engineering",
    institution: "Chandauli Polytechnic",
    location: "Chandauli",
    period: "2021 – 2024",
    score: "76.5%",
    description:
      "Developed a strong engineering foundation through production, manufacturing, mechanical systems, and practical technical coursework.",
    accent: "blue",
    icon: Settings,
  },
  {
    id: "senior-secondary",
    label: "12th Grade",
    title: "12th Grade",
    field: "Senior Secondary (PCM)",
    institution: "St. John's School",
    location: "Chandauli",
    period: "2019 – 2020",
    score: "65.4%",
    description:
      "Strong foundation in Physics, Chemistry, and Mathematics with focus on analytical thinking.",
    accent: "blue",
    icon: BookOpen,
  },
  {
    id: "secondary",
    label: "10th Grade",
    title: "10th Grade",
    field: "Secondary School",
    institution: "St. John's School",
    location: "Chandauli",
    period: "2017 – 2018",
    score: "81.33%",
    description:
      "Academic performance with distinction in Mathematics and Computer Science fundamentals.",
    accent: "blue",
    icon: School,
  },
]

const STACK_TABS = [
  { id: "about-intro", label: "About Me" },
  ...educationCards.map((c) => ({ id: c.id, label: c.label })),
  { id: "focus-building", label: "Focus & Building" },
]

const ITEM_DISTANCE = 72
const ITEM_STACK_DISTANCE = 20

/* =========================================================
   COMPONENT
   ========================================================= */

const AboutSection = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(function AboutSection({ className, ...props }, ref) {
  const stackRef = React.useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = React.useState(0)

  const scrollToCard = React.useCallback((index: number) => {
    const container = stackRef.current
    if (!container) return

    const slots = Array.from(
      container.querySelectorAll<HTMLElement>("[data-stack-slot]")
    )
    if (!slots.length) return

    let top = 0
    for (let i = 0; i < index && i < slots.length; i++) {
      const slot = slots[i]
      if (slot) {
        top += slot.offsetHeight + ITEM_DISTANCE - ITEM_STACK_DISTANCE
      }
    }

    container.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth",
    })
  }, [])

  return (
    <SectionWrapper
      ref={ref}
      id="about"
      className={cn("relative overflow-hidden py-14 sm:py-18 lg:py-20", className)}
      {...props}
    >
      {/* ===================================================
          BACKGROUND GLOWS (MATCHING PORTFOLIO AMBIENCE)
      =================================================== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{
            x: [-20, 25, -20],
            y: [-10, 20, -10],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[12%] top-[10%] h-[340px] w-[340px] rounded-full bg-cyber-blue/6 blur-[120px]"
        />

        <motion.div
          animate={{
            x: [20, -25, 20],
            y: [15, -20, 15],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[10%] bottom-[12%] h-[360px] w-[360px] rounded-full bg-cyber-purple/7 blur-[130px]"
        />
      </div>

      <Container size="cinematic" className="relative z-10 max-w-5xl">
        {/* =================================================
            SECTION HEADER (MATCHING PROJECTS & BLOG STYLE)
        ================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col items-center text-center"
        >
          {/* ICON BADGE */}
          <motion.div
            whileHover={{ scale: 1.08, rotate: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative mb-2 flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-cyber-purple/25 bg-background/60 backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-linear-to-br from-cyber-blue/10 to-cyber-purple/10" />
            <GraduationCap className="relative z-10 h-5 w-5 text-cyber-purple" />
          </motion.div>

          {/* TITLE */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-3xl font-black tracking-[0.18em] text-foreground uppercase sm:text-4xl lg:text-5xl"
          >
            ABOUT &amp; EDUCATION
          </motion.h2>

          {/* SUBTITLE */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-1.5 text-xs tracking-wide text-muted-foreground sm:text-sm"
          >
            My background, academic journey &amp; focus areas.
          </motion.p>

          {/* UNDERLINE */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 90, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-2 h-px bg-linear-to-r from-transparent via-cyber-purple to-transparent shadow-[0_0_12px_rgba(168,85,247,.6)]"
          />
        </motion.div>

        {/* =================================================
            NAVIGATION PILLS
        ================================================= */}
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2">
          {STACK_TABS.map((tab, index) => {
            const isActive = activeIndex === index
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToCard(index)}
                className={cn(
                  "min-h-0 min-w-0 inline-flex items-center rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-all cursor-pointer backdrop-blur-md",
                  isActive
                    ? "border-cyber-purple/45 bg-cyber-purple/15 text-cyber-purple shadow-[0_0_14px_rgba(168,85,247,0.2)]"
                    : "border-white/[0.08] bg-white/[0.025] text-muted-foreground hover:border-white/20 hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* =================================================
            SCROLL STACK CARD DECK
        ================================================= */}
        <div className="relative h-[470px] sm:h-[510px]">
          <ScrollStack
            scrollContainerRef={stackRef}
            itemDistance={ITEM_DISTANCE}
            itemStackDistance={ITEM_STACK_DISTANCE}
            stackPosition={24}
            itemScale={0.04}
            baseScale={0.84}
            dimAmount={0.22}
            holdDistance={90}
            smoothScroll={true}
            snap={true}
            onActiveIndexChange={setActiveIndex}
          >
            {/* ABOUT ME CARD */}
            <ScrollStackItem itemClassName="!h-auto !border-white/[0.1] hover:!border-cyber-blue/30">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyber-blue/[0.08] blur-[70px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-cyber-blue/50 to-transparent"
              />

              <div className="relative flex h-full flex-col justify-between gap-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyber-blue/25 bg-cyber-blue/[0.08] text-cyber-blue">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyber-blue">
                        About Me
                      </span>
                      <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {aboutData.name}
                      </h3>
                      <p className="text-xs text-muted-foreground sm:text-sm">
                        {aboutData.role}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 text-sm leading-relaxed text-foreground/80">
                  <p>{aboutData.shortIntro}</p>
                  <p className="text-muted-foreground">{aboutData.background}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-foreground/80">
                    <Compass className="mr-1 h-3.5 w-3.5 text-cyber-blue" />
                    {aboutData.approach.map((step, idx) => (
                      <React.Fragment key={step}>
                        <span>{step}</span>
                        {idx < aboutData.approach.length - 1 && (
                          <span className="text-muted-foreground/50">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground/70">
                    Scroll for education
                    <ChevronDown className="h-3.5 w-3.5 text-cyber-blue" />
                  </span>
                </div>
              </div>
            </ScrollStackItem>

            {/* EDUCATION CARDS */}
            {educationCards.map((edu) => {
              const Icon = edu.icon
              const isPurple = edu.accent === "purple"

              return (
                <ScrollStackItem
                  key={edu.id}
                  itemClassName={cn(
                    "!h-auto",
                    isPurple
                      ? "!border-cyber-purple/25"
                      : "!border-white/[0.1]"
                  )}
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full blur-[70px]",
                      isPurple
                        ? "bg-cyber-purple/[0.10]"
                        : "bg-cyber-blue/[0.07]"
                    )}
                  />
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent to-transparent",
                      isPurple ? "via-cyber-purple/50" : "via-cyber-blue/40"
                    )}
                  />

                  <div className="relative flex h-full flex-col justify-between gap-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                            isPurple
                              ? "border-cyber-purple/30 bg-cyber-purple/[0.09] text-cyber-purple"
                              : "border-cyber-blue/25 bg-cyber-blue/[0.08] text-cyber-blue"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "text-[10px] font-semibold uppercase tracking-[0.2em]",
                                isPurple
                                  ? "text-cyber-purple"
                                  : "text-cyber-blue"
                              )}
                            >
                              Education
                            </span>
                            {edu.isCurrent && (
                              <span className="rounded-full border border-cyber-purple/35 bg-cyber-purple/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-cyber-purple">
                                Current
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                            {edu.title} — {edu.field}
                          </h3>
                          <p className="text-xs font-medium text-foreground/80 sm:text-sm">
                            {edu.institution}
                          </p>
                        </div>
                      </div>

                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
                          isPurple
                            ? "border-cyber-purple/35 bg-cyber-purple/10 text-cyber-purple"
                            : "border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue"
                        )}
                      >
                        {edu.score}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {edu.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-cyber-blue/80" />
                        {edu.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-cyber-purple/80" />
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </ScrollStackItem>
              )
            })}

            {/* FOCUS AREAS & CURRENTLY BUILDING CARD */}
            <ScrollStackItem itemClassName="!h-auto !border-cyber-purple/25">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyber-purple/[0.10] blur-[70px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-cyber-purple/50 to-transparent"
              />

              <div className="relative flex h-full flex-col justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyber-purple/30 bg-cyber-purple/[0.09] text-cyber-purple">
                    <Rocket className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyber-purple">
                      Current Direction
                    </span>
                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                      Focus Areas &amp; Building
                    </h3>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                      {aboutData.education}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/85">
                      <Sparkles className="h-3.5 w-3.5 text-cyber-purple" />
                      Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {aboutData.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-2.5 py-1 text-xs text-foreground/80"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-foreground/85">
                      <Code2 className="h-3.5 w-3.5 text-cyber-blue" />
                      Currently Building
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {aboutData.currentlyBuilding.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-cyber-blue/25 bg-cyber-blue/[0.08] px-2.5 py-1 text-xs text-cyber-blue"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.08] pt-3">
                  <span className="mr-1 text-[11px] text-muted-foreground">
                    Interests:
                  </span>
                  {aboutData.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-md border border-white/[0.08] bg-white/[0.025] px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollStackItem>
          </ScrollStack>
        </div>

        <p className="mt-4 text-center text-[10px] tracking-wide text-muted-foreground/50">
          Scroll inside the stack or select a tab above to explore
        </p>
      </Container>
    </SectionWrapper>
  )
})

AboutSection.displayName = "AboutSection"

export { AboutSection }
