"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  School,
  Settings,
} from "lucide-react"

import { Container, SectionWrapper } from "@/components/layout"
import { cn } from "@/lib/utils"

/* =========================================================
   EDUCATION DATA (CHRONOLOGICAL: 10TH -> GRADUATION)
   ========================================================= */

interface EducationItem {
  id: string
  title: string
  field: string
  institution: string
  location: string
  period: string
  score: string
  description: string
  position: "top" | "bottom"
  isCurrent?: boolean
  icon: React.ComponentType<{ className?: string }>
}

const educationData: EducationItem[] = [
  {
    id: "secondary",
    title: "10th Grade",
    field: "Secondary School",
    institution: "St. John's School",
    location: "Chandauli",
    period: "2017 – 2018",
    score: "81.33%",
    description:
      "Academic performance with distinction in Mathematics and Computer Science fundamentals.",
    position: "top",
    icon: School,
  },
  {
    id: "senior-secondary",
    title: "12th Grade",
    field: "Senior Secondary (PCM)",
    institution: "St. John's School",
    location: "Chandauli",
    period: "2019 – 2020",
    score: "65.4%",
    description:
      "Strong foundation in Physics, Chemistry, and Mathematics with focus on analytical thinking.",
    position: "bottom",
    icon: BookOpen,
  },
  {
    id: "diploma",
    title: "Diploma",
    field: "Mechanical Engineering",
    institution: "Chandauli Polytechnic",
    location: "Chandauli",
    period: "2021 – 2024",
    score: "76.5%",
    description:
      "Strong engineering foundation in production, manufacturing, mechanical systems, and practical coursework.",
    position: "top",
    icon: Settings,
  },
  {
    id: "btech",
    title: "B.Tech",
    field: "Computer Science Engineering",
    institution: "United Institute of Technology",
    location: "Prayagraj",
    period: "2024 – Present",
    score: "77.4%",
    description:
      "Building expertise in software development, data structures, databases, cybersecurity, AI/ML, and full-stack tech.",
    position: "bottom",
    isCurrent: true,
    icon: GraduationCap,
  },
]

/* =========================================================
   WAVE GEOMETRY CONSTANTS (PERCENTAGE-BASED FULL WIDTH)
   ========================================================= */

const VIEWBOX_W = 1440
const WAVE_HEIGHT = 104
const PEAK_Y = 22
const TROUGH_Y = 82
const STATION_PCT = [12.5, 37.5, 62.5, 87.5] as const
const STATION_X = [180, 540, 900, 1260] as const

/* =========================================================
   EDUCATION WAVE CARD
   ========================================================= */

function EducationWaveCard({
  item,
  isExpanded,
  onToggle,
}: {
  item: EducationItem
  isExpanded: boolean
  onToggle: () => void
}) {
  const Icon = item.icon

  return (
    <div
      className={cn(
        "group relative w-[260px] lg:w-[270px] xl:w-[310px] overflow-hidden rounded-2xl border backdrop-blur-xl transition-colors duration-300",
        isExpanded
          ? "border-cyan-400/55 bg-[#0b1424]/98 shadow-[0_14px_42px_rgba(34,211,238,0.2)]"
          : "border-white/[0.12] bg-[#070d18]/92 hover:border-cyan-400/35 hover:bg-[#0a1220]/95 shadow-[0_10px_28px_rgba(0,0,0,0.42)]"
      )}
    >
      {/* Top subtle cyan highlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-cyan-400/60 to-transparent transition-opacity duration-300",
          isExpanded ? "opacity-100" : "opacity-0 group-hover:opacity-70"
        )}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="min-h-0 min-w-0 flex w-full items-center gap-3 p-3.5 text-left select-none cursor-pointer focus:outline-none"
      >
        {/* Icon */}
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
            isExpanded
              ? "border-cyan-400/45 bg-cyan-400/15 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.2)]"
              : "border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300/85 group-hover:border-cyan-400/35"
          )}
        >
          <Icon className="h-4.5 w-4.5" />
        </div>

        {/* Title & Institution */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="text-sm font-bold tracking-tight text-white truncate">
              {item.title}
            </h3>
            {item.isCurrent && (
              <span className="shrink-0 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-cyan-300">
                Current
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] text-slate-300/85 truncate">
            {item.field}
          </p>
          <p className="mt-0.5 text-[10px] text-muted-foreground/80 truncate">
            {item.institution}
          </p>
        </div>

        {/* Score + Chevron */}
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className="rounded-md border border-cyan-400/25 bg-cyan-400/[0.08] px-2 py-0.5 text-[10px] font-mono font-semibold text-cyan-300">
            {item.score}
          </span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.22 }}
            className="text-muted-foreground/75"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.div>
        </div>
      </button>

      {/* Expandable Details */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/[0.08] px-3.5 pb-3.5 pt-2.5 space-y-2">
              <p className="text-[11px] leading-relaxed text-slate-300">
                {item.description}
              </p>

              <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground/85">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-cyan-400/80" />
                  <span>{item.location}</span>
                </span>
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3 w-3 text-cyan-400/80" />
                  <span>{item.period}</span>
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

const AboutSection = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(function AboutSection({ className, ...props }, ref) {
  // Max one card expanded at a time
  const [expandedId, setExpandedId] = React.useState<string | null>(null)
  const scrollRef = React.useRef<HTMLDivElement | null>(null)

  const handleToggle = React.useCallback((id: string) => {
    setExpandedId((current) => (current === id ? null : id))
  }, [])

  const scrollWave = (direction: "left" | "right") => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    })
  }

  // Smooth full-width sine-wave cubic Bezier curve through all 4 peaks/troughs
  const wavePath = React.useMemo(() => {
    const [x0, x1, x2, x3] = STATION_X
    return [
      `M 0 68`,
      `C 60 68, 95 ${PEAK_Y}, ${x0} ${PEAK_Y}`,
      `C ${x0 + 180} ${PEAK_Y}, ${x1 - 180} ${TROUGH_Y}, ${x1} ${TROUGH_Y}`,
      `C ${x1 + 180} ${TROUGH_Y}, ${x2 - 180} ${PEAK_Y}, ${x2} ${PEAK_Y}`,
      `C ${x2 + 180} ${PEAK_Y}, ${x3 - 180} ${TROUGH_Y}, ${x3} ${TROUGH_Y}`,
      `C ${x3 + 95} ${TROUGH_Y}, 1380 38, ${VIEWBOX_W} 38`,
    ].join(" ")
  }, [])

  return (
    <SectionWrapper
      ref={ref}
      id="about"
      className={cn("relative overflow-hidden py-10 sm:py-12 lg:py-14", className)}
      {...props}
    >
      {/* Background ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[14%] top-[20%] h-72 w-72 rounded-full bg-cyan-400/[0.05] blur-[120px]" />
        <div className="absolute right-[12%] bottom-[16%] h-72 w-72 rounded-full bg-indigo-500/[0.06] blur-[130px]" />
      </div>

      <Container
        size="full"
        padding="none"
        className="relative z-10 w-full px-4 sm:px-6 lg:px-10"
      >
        {/* =================================================
            SECTION HEADER (TIGHT SPACING)
        ================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 flex flex-col items-center text-center sm:mb-4"
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative mb-2 flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl border border-cyber-purple/25 bg-background/60 backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-linear-to-br from-cyber-blue/10 to-cyber-purple/10" />
            <GraduationCap className="relative z-10 h-5 w-5 text-cyber-purple" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="text-3xl font-black tracking-[0.18em] text-foreground uppercase sm:text-4xl lg:text-5xl"
          >
            EDUCATION
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-1 text-xs tracking-wide text-muted-foreground sm:text-sm"
          >
            Click any milestone from 10th to graduation to expand details.
          </motion.p>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: 90, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-2 h-px bg-linear-to-r from-transparent via-cyber-purple to-transparent shadow-[0_0_12px_rgba(168,85,247,.6)]"
          />
        </motion.div>

        {/* Mobile / tablet horizontal scroll buttons */}
        <div className="mb-2 flex items-center justify-end gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => scrollWave("left")}
            aria-label="Scroll education timeline left"
            className="min-h-0 min-w-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-background/80 text-muted-foreground transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollWave("right")}
            aria-label="Scroll education timeline right"
            className="min-h-0 min-w-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-background/80 text-muted-foreground transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* =================================================
            FULL-WIDTH HORIZONTAL GLOWING WAVE TIMELINE
        ================================================= */}
        <div
          ref={scrollRef}
          className="scrollbar-hide overflow-x-auto lg:overflow-visible pb-2"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="relative w-full min-w-[980px] select-none lg:min-w-0">
            {/* TOP CARDS ZONE (10TH & DIPLOMA) */}
            <div className="relative h-[168px] w-full">
              {educationData.map((item, index) => {
                if (item.position !== "top") return null
                const pct = STATION_PCT[index]
                const isExpanded = expandedId === item.id

                return (
                  <div
                    key={item.id}
                    style={{ left: `${pct}%` }}
                    className={cn(
                      "absolute bottom-0 -translate-x-1/2",
                      isExpanded ? "z-30" : "z-10"
                    )}
                  >
                    <EducationWaveCard
                      item={item}
                      isExpanded={isExpanded}
                      onToggle={() => handleToggle(item.id)}
                    />
                  </div>
                )
              })}
            </div>

            {/* MIDDLE SMOOTH FULL-WIDTH GLOWING WAVE + DOTS */}
            <div
              className="relative w-full"
              style={{ height: `${WAVE_HEIGHT}px` }}
            >
              <svg
                viewBox={`0 0 ${VIEWBOX_W} ${WAVE_HEIGHT}`}
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="educationWaveLine"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="rgba(34,211,238,0)" />
                    <stop offset="8%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#67e8f9" />
                    <stop offset="92%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                  </linearGradient>

                  <filter
                    id="educationWaveGlow"
                    x="-10%"
                    y="-40%"
                    width="120%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="5" result="blur" />
                  </filter>
                </defs>

                {/* Vertical dashed connector stems */}
                {educationData.map((item, index) => {
                  const x = STATION_X[index]
                  const isTop = item.position === "top"
                  const yNode = isTop ? PEAK_Y : TROUGH_Y
                  const yEdge = isTop ? 0 : WAVE_HEIGHT
                  const isExpanded = expandedId === item.id

                  return (
                    <line
                      key={`stem-${item.id}`}
                      x1={x}
                      y1={yNode}
                      x2={x}
                      y2={yEdge}
                      stroke={
                        isExpanded
                          ? "#67e8f9"
                          : "rgba(103, 232, 249, 0.45)"
                      }
                      strokeWidth={isExpanded ? 2 : 1.5}
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                    />
                  )
                })}

                {/* Outer blurred cyan wave glow */}
                <path
                  d={wavePath}
                  fill="none"
                  stroke="url(#educationWaveLine)"
                  strokeWidth={9}
                  strokeLinecap="round"
                  opacity={0.55}
                  filter="url(#educationWaveGlow)"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Crisp glowing wave line */}
                <path
                  d={wavePath}
                  fill="none"
                  stroke="url(#educationWaveLine)"
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* Glowing node dots on wave peaks/troughs (percentage aligned, circular) */}
              {educationData.map((item, index) => {
                const pct = STATION_PCT[index]
                const y = item.position === "top" ? PEAK_Y : TROUGH_Y
                const isExpanded = expandedId === item.id

                return (
                  <button
                    key={`dot-${item.id}`}
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    aria-label={`Toggle ${item.title}`}
                    style={{ left: `${pct}%`, top: `${y}px` }}
                    className={cn(
                      "min-h-0 min-w-0 absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 cursor-pointer",
                      isExpanded ? "scale-125 z-20" : "hover:scale-110 z-10"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-0 rounded-full transition-opacity",
                        isExpanded
                          ? "bg-cyan-300/35 animate-ping"
                          : "bg-cyan-300/20"
                      )}
                    />
                    <span
                      className={cn(
                        "relative h-3.5 w-3.5 rounded-full bg-cyan-50 shadow-[0_0_16px_rgba(103,232,249,0.95)]",
                        isExpanded && "ring-2 ring-cyan-300"
                      )}
                    />
                  </button>
                )
              })}
            </div>

            {/* BOTTOM CARDS ZONE (12TH & B.TECH) */}
            <div className="relative h-[168px] w-full">
              {educationData.map((item, index) => {
                if (item.position !== "bottom") return null
                const pct = STATION_PCT[index]
                const isExpanded = expandedId === item.id

                return (
                  <div
                    key={item.id}
                    style={{ left: `${pct}%` }}
                    className={cn(
                      "absolute top-0 -translate-x-1/2",
                      isExpanded ? "z-30" : "z-10"
                    )}
                  >
                    <EducationWaveCard
                      item={item}
                      isExpanded={isExpanded}
                      onToggle={() => handleToggle(item.id)}
                    />
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <p className="mt-2 text-center text-[10px] tracking-wide text-muted-foreground/55 lg:hidden">
          Swipe or use arrows to browse timeline · click any card to expand
        </p>
      </Container>
    </SectionWrapper>
  )
})

AboutSection.displayName = "AboutSection"

export { AboutSection }
