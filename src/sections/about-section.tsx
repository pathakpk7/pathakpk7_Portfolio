"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  MapPin,
  School,
  Settings,
} from "lucide-react"

import { Container, SectionWrapper } from "@/components/layout"
import BounceCards, {
  type BounceCardCustomItem,
} from "@/components/ui/bounce-cards"
import { cn } from "@/lib/utils"

/* =========================================================
   EDUCATION CARD DATA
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
    label: "B.Tech CSE",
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

/* =========================================================
   COMPONENT
   ========================================================= */

const AboutSection = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(function AboutSection({ className, ...props }, ref) {
  const fanWrapperRef = React.useRef<HTMLDivElement | null>(null)
  const [fanWidth, setFanWidth] = React.useState(880)
  const [selectedIndex, setSelectedIndex] = React.useState<number>(-1)

  React.useEffect(() => {
    const el = fanWrapperRef.current
    if (!el) return

    const updateSize = () => {
      setFanWidth(el.clientWidth || 880)
    }
    updateSize()

    const observer = new ResizeObserver(updateSize)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Responsive card dimensions for 4 Education cards centered across the section
  const cardWidth = fanWidth >= 780 ? 240 : fanWidth >= 520 ? 205 : 165
  const cardHeight = fanWidth >= 780 ? 292 : fanWidth >= 520 ? 264 : 236
  const spread = Math.max(
    52,
    Math.min(155, Math.floor((fanWidth - cardWidth - 48) / 3))
  )
  const pushDistance = fanWidth >= 780 ? 150 : fanWidth >= 520 ? 115 : 82
  const containerHeight = cardHeight + 80

  const bounceItems: BounceCardCustomItem[] = React.useMemo(
    () =>
      educationCards.map((edu) => {
        const Icon = edu.icon
        const isPurple = edu.accent === "purple"

        return {
          id: edu.id,
          label: `${edu.title} - ${edu.field}`,
          content: (
            <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5 select-none bg-linear-to-br from-[#0e1526] via-[#0a0f1a] to-[#070b14]">
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-[45px]",
                  isPurple ? "bg-cyber-purple/20" : "bg-cyber-blue/15"
                )}
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent to-transparent",
                  isPurple ? "via-cyber-purple/60" : "via-cyber-blue/50"
                )}
              />

              {/* Header */}
              <div className="relative flex items-start justify-between gap-2">
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                    isPurple
                      ? "border-cyber-purple/35 bg-cyber-purple/15 text-cyber-purple"
                      : "border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                    isPurple
                      ? "border-cyber-purple/35 bg-cyber-purple/15 text-cyber-purple"
                      : "border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue"
                  )}
                >
                  {edu.score}
                </span>
              </div>

              {/* Body */}
              <div className="relative my-auto space-y-1.5 pt-2">
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "text-[9px] font-semibold uppercase tracking-[0.18em]",
                      isPurple ? "text-cyber-purple" : "text-cyber-blue"
                    )}
                  >
                    Education
                  </span>
                  {edu.isCurrent && (
                    <span className="rounded-full border border-cyber-purple/35 bg-cyber-purple/15 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-cyber-purple">
                      Current
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold leading-tight text-foreground sm:text-xl">
                  {edu.title}
                </h3>
                <p className="text-xs font-medium leading-snug text-foreground/85 line-clamp-2">
                  {edu.field}
                </p>
                <p className="text-[11px] text-muted-foreground line-clamp-1">
                  {edu.institution}
                </p>
                <p className="pt-1 text-[11px] leading-relaxed text-muted-foreground/80 line-clamp-3">
                  {edu.description}
                </p>
              </div>

              {/* Footer */}
              <div className="relative flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 shrink-0 text-cyber-blue/75" />
                  <span className="truncate">{edu.location}</span>
                </span>
                <span className="flex items-center gap-1 shrink-0">
                  <CalendarDays className="h-3 w-3 text-cyber-purple/75" />
                  <span>{edu.period}</span>
                </span>
              </div>
            </div>
          ),
        }
      }),
    []
  )

  return (
    <SectionWrapper
      ref={ref}
      id="about"
      className={cn("relative overflow-hidden py-14 sm:py-18 lg:py-20", className)}
      {...props}
    >
      {/* ===================================================
          BACKGROUND GLOWS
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
            SECTION HEADER
        ================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col items-center text-center sm:mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative mb-2 flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-cyber-purple/25 bg-background/60 backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-linear-to-br from-cyber-blue/10 to-cyber-purple/10" />
            <GraduationCap className="relative z-10 h-5 w-5 text-cyber-purple" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-3xl font-black tracking-[0.18em] text-foreground uppercase sm:text-4xl lg:text-5xl"
          >
            EDUCATION
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-1.5 text-xs tracking-wide text-muted-foreground sm:text-sm"
          >
            My academic journey &amp; qualifications.
          </motion.p>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 90, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-2 h-px bg-linear-to-r from-transparent via-cyber-purple to-transparent shadow-[0_0_12px_rgba(168,85,247,.6)]"
          />
        </motion.div>

        {/* =================================================
            EDUCATION BOUNCECARDS FAN
        ================================================= */}
        <div
          ref={fanWrapperRef}
          className="flex flex-col items-center justify-center"
        >
          {/* Quick-select pills */}
          <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
            {educationCards.map((edu, idx) => {
              const isSelected = selectedIndex === idx
              return (
                <button
                  key={edu.id}
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev === idx ? -1 : idx))
                  }
                  className={cn(
                    "min-h-0 min-w-0 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-all cursor-pointer",
                    isSelected
                      ? "border-cyber-purple/45 bg-cyber-purple/15 text-cyber-purple shadow-[0_0_12px_rgba(168,85,247,0.2)]"
                      : "border-white/[0.08] bg-white/[0.025] text-muted-foreground hover:border-white/20 hover:text-foreground"
                  )}
                >
                  {edu.label}
                </button>
              )
            })}
          </div>

          <BounceCards
            items={bounceItems}
            containerWidth={fanWidth}
            containerHeight={containerHeight}
            cardWidth={cardWidth}
            cardHeight={cardHeight}
            spread={spread}
            rotation={8}
            arc={18}
            pushDistance={pushDistance}
            hoverScale={1.08}
            bounciness={0.6}
            animationDelay={0.2}
            animationStagger={0.07}
            borderWidth={1}
            borderColor="rgba(255, 255, 255, 0.14)"
            cardBackground="#0a0f1a"
            radius={24}
            shadow
            enableHover
            activeIndex={selectedIndex}
            onCardClick={(idx) =>
              setSelectedIndex((prev) => (prev === idx ? -1 : idx))
            }
          />

          <p className="mt-1 text-center text-[10px] tracking-wide text-muted-foreground/55">
            Hover or tap any card to spread and inspect details
          </p>
        </div>
      </Container>
    </SectionWrapper>
  )
})

AboutSection.displayName = "AboutSection"

export { AboutSection }
