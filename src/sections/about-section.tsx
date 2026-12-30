"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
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
import { cn } from "@/lib/utils"
import { aboutData } from "@/data/about"

/* =========================================================
   ROAD TIMELINE DATA (CHRONOLOGICAL: ABOUT + EDUCATION)
   ========================================================= */

interface RoadMilestoneBase {
  id: string
  step: string
  shortLabel: string
  position: "top" | "bottom"
  accent: "blue" | "purple"
  icon: React.ComponentType<{ className?: string }>
}

interface AboutIntroMilestone extends RoadMilestoneBase {
  kind: "about-intro"
  title: string
  subtitle: string
  intro: string
  background: string
  approach: string[]
}

interface EducationMilestone extends RoadMilestoneBase {
  kind: "education"
  title: string
  field: string
  institution: string
  location: string
  period: string
  score: string
  description: string
  isCurrent?: boolean
}

interface AboutFocusMilestone extends RoadMilestoneBase {
  kind: "about-focus"
  title: string
  subtitle: string
  focusAreas: string[]
  currentlyBuilding: string[]
}

type RoadMilestone =
  | AboutIntroMilestone
  | EducationMilestone
  | AboutFocusMilestone

const roadMilestones: RoadMilestone[] = [
  {
    id: "about-intro",
    kind: "about-intro",
    step: "01",
    shortLabel: "About Me",
    position: "top",
    accent: "blue",
    icon: User,
    title: aboutData.name,
    subtitle: aboutData.role,
    intro: aboutData.shortIntro,
    background: aboutData.background,
    approach: aboutData.approach,
  },
  {
    id: "secondary",
    kind: "education",
    step: "02",
    shortLabel: "10th Grade",
    position: "bottom",
    accent: "blue",
    icon: School,
    title: "10th Grade",
    field: "Secondary School",
    institution: "St. John's School",
    location: "Chandauli",
    period: "2017 – 2018",
    score: "81.33%",
    description:
      "Academic performance with distinction in Mathematics and Computer Science fundamentals.",
  },
  {
    id: "senior-secondary",
    kind: "education",
    step: "03",
    shortLabel: "12th (PCM)",
    position: "top",
    accent: "blue",
    icon: BookOpen,
    title: "12th Grade",
    field: "Senior Secondary (PCM)",
    institution: "St. John's School",
    location: "Chandauli",
    period: "2019 – 2020",
    score: "65.4%",
    description:
      "Strong foundation in Physics, Chemistry, and Mathematics with focus on analytical thinking.",
  },
  {
    id: "diploma",
    kind: "education",
    step: "04",
    shortLabel: "Diploma",
    position: "bottom",
    accent: "blue",
    icon: Settings,
    title: "Diploma",
    field: "Mechanical Engineering",
    institution: "Chandauli Polytechnic",
    location: "Chandauli",
    period: "2021 – 2024",
    score: "76.5%",
    description:
      "Developed a strong engineering foundation through production, manufacturing, mechanical systems, and practical technical coursework.",
  },
  {
    id: "btech",
    kind: "education",
    step: "05",
    shortLabel: "B.Tech CSE",
    position: "top",
    accent: "purple",
    icon: GraduationCap,
    title: "B.Tech",
    field: "Computer Science Engineering",
    institution: "United Institute of Technology",
    location: "Prayagraj",
    period: "2024 – Present",
    score: "77.4%",
    description:
      "Building expertise in software development, data structures, databases, cybersecurity, AI/ML, and modern full-stack technologies.",
    isCurrent: true,
  },
  {
    id: "about-focus",
    kind: "about-focus",
    step: "06",
    shortLabel: "Now & Next",
    position: "bottom",
    accent: "purple",
    icon: Rocket,
    title: "Focus & Building",
    subtitle: "Current Engineering Direction",
    focusAreas: aboutData.focusAreas,
    currentlyBuilding: aboutData.currentlyBuilding,
  },
]

/* =========================================================
   ZIG-ZAG ROAD GEOMETRY CONSTANTS
   ========================================================= */

const ROAD_WIDTH = 1220
const CARD_WIDTH = 312
const ROAD_HEIGHT = 136
const TOP_VERTEX_Y = 26
const BOTTOM_VERTEX_Y = 110
const CENTER_Y = 68

// X centers for the 6 stations (176px horizontal step, 352px same-row spacing)
const STATION_X = [170, 346, 522, 698, 874, 1050]

/* =========================================================
   MILESTONE CARD RENDERER
   ========================================================= */

function MilestoneCard({
  milestone,
  isActive,
  showFullDetails,
  onSelect,
}: {
  milestone: RoadMilestone
  isActive: boolean
  showFullDetails: boolean
  onSelect: () => void
}) {
  const Icon = milestone.icon
  const isPurple = milestone.accent === "purple"
  const expanded = isActive || showFullDetails

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: milestone.position === "top" ? -4 : 4 }}
      transition={{ duration: 0.2 }}
      style={{ width: `${CARD_WIDTH}px` }}
      className={cn(
        "min-h-0 min-w-0 group relative flex flex-col rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-300 cursor-pointer focus:outline-none",
        isActive
          ? isPurple
            ? "border-cyber-purple/55 bg-[#0f1728]/95 shadow-[0_14px_40px_rgba(168,85,247,0.18)]"
            : "border-cyber-blue/55 bg-[#0f1728]/95 shadow-[0_14px_40px_rgba(34,211,238,0.18)]"
          : "border-white/10 bg-[#0c121e]/85 hover:border-white/25 hover:bg-[#0e1626]/95 shadow-lg"
      )}
    >
      {/* Top accent hairline */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-6 top-0 h-px transition-opacity duration-300",
          isPurple
            ? "bg-linear-to-r from-transparent via-cyber-purple/70 to-transparent"
            : "bg-linear-to-r from-transparent via-cyber-blue/70 to-transparent",
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-70"
        )}
      />

      {milestone.kind === "about-intro" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white truncate">
                  {milestone.title}
                </h3>
                <p className="text-[11px] text-cyber-blue/90 truncate">
                  {milestone.subtitle}
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-full border border-cyber-blue/30 bg-cyber-blue/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-cyber-blue">
              About
            </span>
          </div>

          <p
            className={cn(
              "text-xs leading-relaxed text-slate-300",
              !expanded && "line-clamp-3"
            )}
          >
            {milestone.intro}
          </p>

          {expanded && (
            <p className="text-[11px] leading-relaxed text-muted-foreground border-t border-white/10 pt-2">
              {milestone.background}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-1 pt-0.5">
            <Compass className="h-3 w-3 text-cyber-blue/80 mr-0.5" />
            {milestone.approach.map((step, idx) => (
              <React.Fragment key={step}>
                <span className="text-[10px] font-mono text-slate-200">
                  {step}
                </span>
                {idx < milestone.approach.length - 1 && (
                  <span className="text-[10px] text-muted-foreground/60">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {milestone.kind === "education" && (
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                  isPurple
                    ? "border-cyber-purple/35 bg-cyber-purple/15 text-cyber-purple"
                    : "border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue"
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold text-white truncate">
                    {milestone.title}
                  </h3>
                  {milestone.isCurrent && (
                    <span className="rounded-full border border-cyber-purple/40 bg-cyber-purple/15 px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider text-cyber-purple">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-300/90 truncate">
                  {milestone.field}
                </p>
              </div>
            </div>

            <span
              className={cn(
                "shrink-0 rounded-md border px-2 py-0.5 text-xs font-mono font-semibold",
                isPurple
                  ? "border-cyber-purple/35 bg-cyber-purple/10 text-cyber-purple"
                  : "border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue"
              )}
            >
              {milestone.score}
            </span>
          </div>

          <p className="text-xs font-medium text-white/85 truncate">
            {milestone.institution}
          </p>

          <p
            className={cn(
              "text-[11px] leading-relaxed text-muted-foreground",
              !expanded && "line-clamp-2"
            )}
          >
            {milestone.description}
          </p>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] font-mono text-muted-foreground/80">
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3 text-cyber-blue/70" />
              {milestone.location}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3 text-cyber-purple/70" />
              {milestone.period}
            </span>
          </div>
        </div>
      )}

      {milestone.kind === "about-focus" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyber-purple/35 bg-cyber-purple/15 text-cyber-purple">
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-white truncate">
                  {milestone.title}
                </h3>
                <p className="text-[11px] text-cyber-purple/90 truncate">
                  {milestone.subtitle}
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-full border border-cyber-purple/35 bg-cyber-purple/10 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-cyber-purple">
              Now
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-slate-300">
              <Sparkles className="h-3 w-3 text-cyber-purple" />
              Focus Areas
            </p>
            <div className="flex flex-wrap gap-1">
              {milestone.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-200"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {expanded && (
            <div className="space-y-1.5 border-t border-white/10 pt-2">
              <p className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-slate-300">
                <Code2 className="h-3 w-3 text-cyber-blue" />
                Currently Building
              </p>
              <div className="flex flex-wrap gap-1">
                {milestone.currentlyBuilding.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-cyber-blue/25 bg-cyber-blue/10 px-2 py-0.5 text-[10px] text-cyber-blue"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </motion.button>
  )
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

const AboutSection = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(function AboutSection({ className, ...props }, ref) {
  const [activeId, setActiveId] = React.useState<string>("btech")
  const [showAllDetails, setShowAllDetails] = React.useState<boolean>(true)
  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null)

  const scrollRoadBy = (direction: "left" | "right") => {
    const el = scrollContainerRef.current
    if (!el) return
    const delta = direction === "left" ? -340 : 340
    el.scrollBy({ left: delta, behavior: "smooth" })
  }

  const selectAndCenterMilestone = (id: string, index: number) => {
    setActiveId(id)
    const el = scrollContainerRef.current
    const targetX = STATION_X[index]
    if (!el || targetX === undefined) return
    const desiredScrollLeft = Math.max(0, targetX - el.clientWidth / 2)
    el.scrollTo({ left: desiredScrollLeft, behavior: "smooth" })
  }

  // Build SVG zig-zag road path string connecting all 6 vertices
  const roadPath = React.useMemo(() => {
    const points = roadMilestones.map((m, idx) => {
      const x = STATION_X[idx]
      const y = m.position === "top" ? TOP_VERTEX_Y : BOTTOM_VERTEX_Y
      return `${x} ${y}`
    })
    return `M 16 ${CENTER_Y} L ${points.join(" L ")} L ${ROAD_WIDTH - 16} ${CENTER_Y}`
  }, [])

  return (
    <SectionWrapper
      ref={ref}
      id="about"
      className={cn("relative overflow-hidden py-20 sm:py-28", className)}
      {...props}
    >
      {/* Subtle ambient background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-[20%] h-72 w-72 rounded-full bg-cyber-blue/6 blur-[120px]" />
        <div className="absolute right-[10%] bottom-[15%] h-72 w-72 rounded-full bg-cyber-purple/7 blur-[120px]" />
      </div>

      <Container size="cinematic" className="relative z-10 max-w-[1320px]">
        {/* =================================================
            SECTION HEADER
            ================================================= */}
        <div className="mb-10 text-center sm:mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-xs font-mono font-medium uppercase tracking-wider text-cyber-blue"
          >
            Get to know me
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          >
            About &{" "}
            <span className="bg-linear-to-r from-cyber-blue via-indigo-400 to-cyber-purple bg-clip-text text-transparent">
              Education
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-3 text-sm text-muted-foreground sm:text-base"
          >
            Follow the horizontal zig-zag road through my background, academic journey, and what I&apos;m building now
          </motion.p>
        </div>

        {/* =================================================
            ROAD CONTROLS & MILESTONE JUMP BAR
            ================================================= */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {roadMilestones.map((milestone, index) => {
              const active = activeId === milestone.id
              const isPurple = milestone.accent === "purple"

              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => selectAndCenterMilestone(milestone.id, index)}
                  className={cn(
                    "min-h-0 min-w-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono transition-all",
                    active
                      ? isPurple
                        ? "border-cyber-purple/50 bg-cyber-purple/15 text-cyber-purple shadow-[0_0_12px_rgba(168,85,247,0.2)]"
                        : "border-cyber-blue/50 bg-cyber-blue/15 text-cyber-blue shadow-[0_0_12px_rgba(34,211,238,0.2)]"
                      : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/25 hover:text-white"
                  )}
                >
                  <span className="opacity-65">{milestone.step}</span>
                  <span>{milestone.shortLabel}</span>
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => setShowAllDetails((prev) => !prev)}
              className="min-h-0 min-w-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-mono text-cyber-blue transition-colors hover:border-cyber-blue/40 hover:bg-cyber-blue/10"
            >
              {showAllDetails ? "Compact View" : "Expand All"}
            </button>

            <div className="flex items-center gap-1.5 xl:hidden">
              <button
                type="button"
                onClick={() => scrollRoadBy("left")}
                aria-label="Scroll road left"
                className="min-h-0 min-w-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-background/80 text-muted-foreground transition hover:border-cyber-blue/50 hover:text-cyber-blue"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRoadBy("right")}
                aria-label="Scroll road right"
                className="min-h-0 min-w-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-background/80 text-muted-foreground transition hover:border-cyber-purple/50 hover:text-cyber-purple"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* =================================================
            HORIZONTAL ZIG-ZAG ROAD TIMELINE
            ================================================= */}
        <div className="relative rounded-3xl border border-white/[0.08] bg-[#070c16]/75 p-4 sm:p-6 backdrop-blur-xl shadow-2xl">
          <div
            ref={scrollContainerRef}
            className="scrollbar-hide overflow-x-auto pb-2"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div
              className="relative mx-auto select-none"
              style={{ width: `${ROAD_WIDTH}px` }}
            >
              {/* -------------------------------------------------
                  TOP CARDS ROW (STATIONS 01, 03, 05)
                  ------------------------------------------------- */}
              <div className="relative h-[272px] w-full">
                {roadMilestones.map((milestone, index) => {
                  if (milestone.position !== "top") return null
                  const x = STATION_X[index]
                  const isActive = activeId === milestone.id

                  return (
                    <div
                      key={milestone.id}
                      style={{ left: `${x}px` }}
                      className={cn(
                        "absolute bottom-0 -translate-x-1/2 transition-all",
                        isActive ? "z-20" : "z-10"
                      )}
                    >
                      <MilestoneCard
                        milestone={milestone}
                        isActive={isActive}
                        showFullDetails={showAllDetails}
                        onSelect={() => setActiveId(milestone.id)}
                      />
                    </div>
                  )
                })}
              </div>

              {/* -------------------------------------------------
                  MIDDLE HORIZONTAL ZIG-ZAG ROAD LINE + NODES
                  ------------------------------------------------- */}
              <div
                className="relative w-full"
                style={{ height: `${ROAD_HEIGHT}px` }}
              >
                <svg
                  viewBox={`0 0 ${ROAD_WIDTH} ${ROAD_HEIGHT}`}
                  className="h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="aboutRoadGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="55%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>

                  {/* Connector stems from zig-zag vertices to cards */}
                  {roadMilestones.map((milestone, index) => {
                    const x = STATION_X[index]
                    const isTop = milestone.position === "top"
                    const yStart = isTop ? TOP_VERTEX_Y : BOTTOM_VERTEX_Y
                    const yEnd = isTop ? 0 : ROAD_HEIGHT
                    const isActive = activeId === milestone.id

                    return (
                      <line
                        key={`stem-${milestone.id}`}
                        x1={x}
                        y1={yStart}
                        x2={x}
                        y2={yEnd}
                        stroke={
                          isActive
                            ? milestone.accent === "purple"
                              ? "#a855f7"
                              : "#22d3ee"
                            : "rgba(255,255,255,0.22)"
                        }
                        strokeWidth={isActive ? 2.5 : 1.5}
                        strokeDasharray="4 4"
                      />
                    )
                  })}

                  {/* Outer cyber glow along zig-zag road */}
                  <path
                    d={roadPath}
                    fill="none"
                    stroke="url(#aboutRoadGradient)"
                    strokeWidth={36}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.14}
                  />

                  {/* Road shoulder edge */}
                  <path
                    d={roadPath}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth={28}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Road asphalt surface */}
                  <path
                    d={roadPath}
                    fill="none"
                    stroke="#0a1220"
                    strokeWidth={24}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Center dashed road line */}
                  <motion.path
                    d={roadPath}
                    fill="none"
                    stroke="url(#aboutRoadGradient)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="10 10"
                    animate={{ strokeDashoffset: [0, -40] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </svg>

                {/* Interactive Milestone Nodes on each zig-zag vertex */}
                {roadMilestones.map((milestone, index) => {
                  const x = STATION_X[index]
                  const y =
                    milestone.position === "top"
                      ? TOP_VERTEX_Y
                      : BOTTOM_VERTEX_Y
                  const isActive = activeId === milestone.id
                  const isPurple = milestone.accent === "purple"
                  const Icon = milestone.icon

                  return (
                    <button
                      key={`node-${milestone.id}`}
                      type="button"
                      onClick={() => setActiveId(milestone.id)}
                      aria-label={`Select ${milestone.shortLabel}`}
                      style={{
                        left: `${x}px`,
                        top: `${y}px`,
                      }}
                      className={cn(
                        "min-h-0 min-w-0 absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-300 cursor-pointer",
                        isActive
                          ? isPurple
                            ? "z-30 scale-110 border-cyber-purple bg-[#130f24] text-cyber-purple shadow-[0_0_22px_rgba(168,85,247,0.55)]"
                            : "z-30 scale-110 border-cyber-blue bg-[#0b1929] text-cyber-blue shadow-[0_0_22px_rgba(34,211,238,0.55)]"
                          : "z-20 border-white/25 bg-[#0c1424] text-slate-300 hover:scale-105 hover:border-white/50 hover:text-white"
                      )}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -inset-1.5 rounded-full animate-ping opacity-25",
                            isPurple ? "bg-cyber-purple" : "bg-cyber-blue"
                          )}
                        />
                      )}
                      <Icon className="relative z-10 h-4 w-4" />
                    </button>
                  )
                })}
              </div>

              {/* -------------------------------------------------
                  BOTTOM CARDS ROW (STATIONS 02, 04, 06)
                  ------------------------------------------------- */}
              <div className="relative h-[272px] w-full">
                {roadMilestones.map((milestone, index) => {
                  if (milestone.position !== "bottom") return null
                  const x = STATION_X[index]
                  const isActive = activeId === milestone.id

                  return (
                    <div
                      key={milestone.id}
                      style={{ left: `${x}px` }}
                      className={cn(
                        "absolute top-0 -translate-x-1/2 transition-all",
                        isActive ? "z-20" : "z-10"
                      )}
                    >
                      <MilestoneCard
                        milestone={milestone}
                        isActive={isActive}
                        showFullDetails={showAllDetails}
                        onSelect={() => setActiveId(milestone.id)}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <p className="mt-2 text-center text-[11px] font-mono text-muted-foreground/60 xl:hidden">
            Swipe or use arrows to follow the zig-zag road →
          </p>
        </div>
      </Container>
    </SectionWrapper>
  )
})

AboutSection.displayName = "AboutSection"

export { AboutSection }
