"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Crown,
  ExternalLink,
  FolderGit2,
  Globe,
  Maximize2,
  MapPin,
  Sparkles,
  X,
} from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"

import { Container, SectionWrapper } from "@/components/layout"
import Folder, { type FolderItem } from "@/components/ui/folder"
import { cn } from "@/lib/utils"

/* =========================================================
   TYPES
   ========================================================= */

interface ExperienceProject {
  name: string
  github: string
  live?: string
  summary: string
}

interface Experience {
  id: number
  role: string
  company: string
  tabLabel: string
  badge?: string
  type: string
  duration: string
  location: string
  status: "Current" | "Completed" | "Upcoming"
  description: string
  skills: string[]
  linkedin?: string
  project: ExperienceProject
  folderColor: string
  icon: React.ComponentType<{ className?: string }>
}

/* =========================================================
   EXPERIENCE DATA
   ========================================================= */

const experiences: Experience[] = [
  {
    id: 1,
    role: "Associate L1 – Data Analytics Intern",
    company: "INFOTACT SOLUTIONS",
    tabLabel: "Infotact",
    badge: "Team Leader",
    type: "Internship",
    duration: "Nov 2026 – Feb 2027",
    location: "Remote",
    status: "Current",
    description:
      "Working on data analytics and FinOps-oriented workflows, including cloud billing data processing, data quality assessment, schema validation, exploratory data analysis, and unit economics. Contributing to FinOpsFlow, a collaborative project focused on cloud cost analysis and optimization through structured billing data and application telemetry.",
    skills: [
      "Python",
      "SQL",
      "Pandas",
      "Data Analytics",
      "Data Cleaning",
      "EDA",
      "Cloud Cost Analysis",
      "FinOps",
      "Data Validation",
      "Git",
      "GitHub",
    ],
    linkedin: "https://lnkd.in/p/dePUrWS5",
    project: {
      name: "FinOpsFlow",
      github: "https://github.com/pathakpk7/FinOPsFlow_",
      live: "https://finopsflow.vercel.app",
      summary:
        "Cloud cost intelligence & unit economics platform normalizing AWS & Azure billing into FOCUS 1.0 with Python, DuckDB, dbt, Express, and a React + TypeScript dashboard.",
    },
    folderColor: "#0ea5e9",
    icon: BriefcaseBusiness,
  },
  {
    id: 2,
    role: "Data Analyst Intern",
    company: "InternAlpha",
    tabLabel: "InternAlpha",
    type: "Internship",
    duration: "Aug 2026 – Sep 2026",
    location: "Remote",
    status: "Completed",
    description:
      "Worked with real-world datasets across data analysis, visualization, preprocessing, and cleaning. Applied analytical techniques to identify patterns, extract insights, and communicate findings through structured data-driven workflows.",
    skills: [
      "Data Analytics",
      "Data Visualization",
      "Data Cleaning",
      "Python",
      "SQL",
      "Statistical Analysis",
    ],
    linkedin:
      "https://www.linkedin.com/posts/prasoon7pathak07_internalpha-internship-dataanalytics-ugcPost-7484572440786862081-7hsb/",
    project: {
      name: "IAIP — Sales & Customer Segmentation",
      github: "https://github.com/pathakpk7/IAIP",
      live: "https://pathakpk7.github.io/IAIP/",
      summary:
        "Sales data analysis and customer segmentation built with Python, Pandas, Matplotlib, Seaborn, and K-Means clustering.",
    },
    folderColor: "#7c3aed",
    icon: BriefcaseBusiness,
  },
  {
    id: 3,
    role: "Generative AI Virtual Intern",
    company: "IBM SkillsBuild",
    tabLabel: "IBM AI",
    type: "Virtual Internship",
    duration: "Aug 2025 – Sep 2025",
    location: "Remote",
    status: "Completed",
    description:
      "Completed IBM's Generative AI Virtual Internship with exposure to Generative AI, Large Language Models, Prompt Engineering, Responsible AI, and enterprise AI workflows.",
    skills: [
      "Generative AI",
      "LLMs",
      "Prompt Engineering",
      "Responsible AI",
      "IBM SkillsBuild",
    ],
    linkedin:
      "https://www.linkedin.com/posts/prasoon7pathak07_ibm-generativeai-ai-share-7377722479009755136-AtlC/",
    project: {
      name: "AI Social Studio",
      github:
        "https://github.com/pathakpk7/Social_Media_Post_and_Caption_Generator",
      live: "https://ai-social-studio-omega.vercel.app",
      summary:
        "AI-powered web platform for generating social media captions, hashtag strategies, multi-channel campaigns, and poster graphics using Google Gemini AI, FastAPI, React, TypeScript, and TailwindCSS.",
    },
    folderColor: "#6366f1",
    icon: BrainCircuit,
  },
]

/* =========================================================
   CLIENT HOOK FOR PORTAL
   ========================================================= */

function useIsClient(): boolean {
  return React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
}

function useIsMobile(): boolean {
  return React.useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {}
      const mq = window.matchMedia("(max-width: 767px)")
      mq.addEventListener("change", onStoreChange)
      return () => mq.removeEventListener("change", onStoreChange)
    },
    () =>
      typeof window !== "undefined"
        ? window.matchMedia("(max-width: 767px)").matches
        : false,
    () => false
  )
}

/* =========================================================
   FOLDER DOCUMENT PAGES FOR EACH EXPERIENCE
   ========================================================= */

function buildExperiencePages(experience: Experience): FolderItem[] {
  const Icon = experience.icon
  const isCurrent = experience.status === "Current"

  return [
    {
      content: (
        <div className="flex h-full w-full flex-col justify-between overflow-hidden bg-[#f8fafc] p-3.5 text-[#0f172a]">
          <div className="flex items-start justify-between gap-1.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900/10 text-slate-800">
              <Icon className="h-4 w-4" />
            </div>
            <span
              className={cn(
                "shrink-0 rounded-full px-2 py-0.5 text-[7.5px] font-bold uppercase tracking-wider",
                isCurrent
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-200 text-slate-700"
              )}
            >
              {experience.status}
            </span>
          </div>

          <div className="my-auto min-w-0 space-y-1 py-1">
            {experience.badge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[7px] font-bold uppercase tracking-wider text-amber-800">
                <Crown className="h-2.5 w-2.5" />
                {experience.badge}
              </span>
            )}
            <p className="text-[7.5px] font-bold uppercase tracking-widest text-indigo-600">
              {experience.type}
            </p>
            <h4 className="line-clamp-3 text-[11px] font-extrabold leading-tight text-slate-900">
              {experience.role}
            </h4>
            <p className="truncate text-[9px] font-semibold text-slate-600">
              {experience.company}
            </p>
          </div>

          <div className="space-y-0.5 border-t border-slate-200 pt-1.5 text-[7.5px] text-slate-500">
            <div className="flex items-center gap-1 truncate">
              <CalendarDays className="h-2.5 w-2.5 shrink-0" />
              <span className="truncate">{experience.duration}</span>
            </div>
            <div className="flex items-center gap-1 truncate">
              <MapPin className="h-2.5 w-2.5 shrink-0" />
              <span className="truncate">{experience.location}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      content: (
        <div className="flex h-full w-full flex-col justify-between overflow-hidden bg-[#f8fafc] p-3.5 text-[#0f172a]">
          <p className="text-[7.5px] font-bold uppercase tracking-widest text-sky-600">
            Overview
          </p>
          <p className="my-auto line-clamp-[9] text-[8.5px] leading-[1.38] text-slate-700 break-words">
            {experience.description}
          </p>
          <p className="truncate border-t border-slate-200 pt-1 text-[7px] font-semibold uppercase tracking-wider text-slate-400">
            {experience.company}
          </p>
        </div>
      ),
    },
    {
      content: (
        <div className="flex h-full w-full flex-col justify-between overflow-hidden bg-[#f8fafc] p-3.5 text-[#0f172a]">
          <div className="min-w-0 space-y-1.5">
            <p className="text-[7.5px] font-bold uppercase tracking-widest text-violet-600">
              Skills
            </p>
            <div className="flex flex-wrap gap-1 overflow-hidden">
              {experience.skills.slice(0, 5).map((skill) => (
                <span
                  key={skill}
                  className="max-w-full truncate rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[7px] font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
              {experience.skills.length > 5 && (
                <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[7px] font-semibold text-slate-600">
                  +{experience.skills.length - 5}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-1.5 border-t border-slate-200 pt-1.5">
            <p className="truncate text-[7.5px] font-bold text-slate-800">
              {experience.project.name}
            </p>
            <div className="flex items-center gap-1">
              <a
                href={experience.project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-0 min-w-0 relative z-50 inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-slate-900 px-1.5 py-1 text-[7.5px] font-semibold text-white transition hover:bg-slate-700 cursor-pointer"
              >
                <FaGithub className="h-2.5 w-2.5 shrink-0" />
                <span>Code</span>
              </a>
              {experience.project.live && (
                <a
                  href={experience.project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-0 min-w-0 relative z-50 inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-emerald-600 px-1.5 py-1 text-[7.5px] font-semibold text-white transition hover:bg-emerald-700 cursor-pointer"
                >
                  <Globe className="h-2.5 w-2.5 shrink-0" />
                  <span>Live</span>
                </a>
              )}
            </div>

            {experience.linkedin && (
              <a
                href={experience.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-0 min-w-0 relative z-50 inline-flex w-full items-center justify-center gap-1 rounded-md bg-[#0A66C2] px-2 py-1 text-[7.5px] font-semibold text-white transition hover:bg-[#084f96] cursor-pointer"
              >
                <FaLinkedin className="h-2.5 w-2.5 shrink-0" />
                <span>LinkedIn Post</span>
                <ArrowUpRight className="h-2.5 w-2.5 shrink-0" />
              </a>
            )}
          </div>
        </div>
      ),
    },
  ]
}

/* =========================================================
   EXPANDED EXPERIENCE MODAL (PORTAL)
   ========================================================= */

function ExperienceDetailModal({
  experience,
  onClose,
}: {
  experience: Experience | null
  onClose: () => void
}) {
  const isMounted = useIsClient()

  React.useEffect(() => {
    if (!experience) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [experience, onClose])

  if (!isMounted) return null

  return createPortal(
    <AnimatePresence>
      {experience && (
        <div
          key="experience-modal-root"
          data-lenis-prevent="true"
          className="fixed inset-0 z-[130] overflow-y-auto overscroll-contain"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          <div
            onClick={onClose}
            className="relative z-10 flex min-h-full items-center justify-center px-4 py-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[26px] border border-white/15 bg-[#0b111c]/98 p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.7)] backdrop-blur-2xl"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyber-purple/15 blur-[80px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-cyber-purple/60 to-transparent"
              />

              {/* Header */}
              <div className="relative flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyber-purple">
                      {experience.type}
                    </span>

                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                        experience.status === "Current"
                          ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-400"
                          : "border-white/15 bg-white/[0.04] text-muted-foreground"
                      )}
                    >
                      {experience.status === "Current" ? (
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {experience.status}
                    </span>

                    {experience.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        <Crown className="h-3 w-3" />
                        {experience.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {experience.role}
                  </h3>
                  <p className="text-sm font-semibold text-cyber-blue sm:text-base">
                    {experience.company}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close experience details"
                  className="min-h-0 min-w-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition hover:border-cyber-purple/45 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Meta */}
              <div className="relative mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-white/[0.08] py-3.5 text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-cyber-purple" />
                  {experience.duration}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-cyber-blue" />
                  {experience.location}
                </span>
              </div>

              {/* Full Description */}
              <p className="relative mt-5 text-sm leading-7 text-slate-300 sm:text-[15px]">
                {experience.description}
              </p>

              {/* All Skills */}
              <div className="relative mt-6 space-y-2.5">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/85">
                  Skills &amp; Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Internship Project Card */}
              <div className="relative mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyber-blue/30 bg-cyber-blue/10 text-cyber-blue">
                      <FolderGit2 className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyber-blue">
                        Internship Project
                      </p>
                      <h4 className="text-sm font-semibold text-white sm:text-base">
                        {experience.project.name}
                      </h4>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-6 text-slate-300 sm:text-sm">
                  {experience.project.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={experience.project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-0 min-w-0 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.12]"
                  >
                    <FaGithub className="h-4 w-4" />
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  {experience.project.live && (
                    <a
                      href={experience.project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-0 min-w-0 inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/15 px-4 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-400/25"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Website</span>
                    </a>
                  )}
                </div>
              </div>

              {/* LinkedIn CTA */}
              {experience.linkedin && (
                <div className="relative mt-5 flex items-center justify-start">
                  <a
                    href={experience.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-[#0A66C2]/50 bg-[#0A66C2]/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A66C2]/35"
                  >
                    <FaLinkedin className="h-4 w-4 text-[#38bdf8]" />
                    <span>View LinkedIn Post</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}

/* =========================================================
   EXPERIENCE SECTION
   ========================================================= */

const ExperienceSection = React.forwardRef<
  React.ElementRef<typeof SectionWrapper>,
  Omit<React.ComponentPropsWithoutRef<typeof SectionWrapper>, "children">
>(({ className, ...props }, ref) => {
  const [openId, setOpenId] = React.useState<number | null>(null)
  const [expandedExperience, setExpandedExperience] =
    React.useState<Experience | null>(null)
  const isMobile = useIsMobile()

  return (
    <SectionWrapper
      ref={ref}
      id="experience"
      className={cn(
        "relative w-full overflow-x-clip overflow-y-visible py-20 sm:py-24 lg:py-28",
        className
      )}
      {...props}
    >
      {/* AMBIENT BACKGROUND */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[20%] h-64 w-64 rounded-full bg-cyber-blue/[0.04] blur-[110px]"
        animate={{ x: [0, 25, 0], y: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[10%] right-[8%] h-72 w-72 rounded-full bg-cyber-purple/[0.05] blur-[120px]"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <Container size="full" className="relative z-10">
        <div className="mx-auto w-full max-w-7xl">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-14 sm:mb-20"
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 10, -6, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles className="h-4 w-4 text-cyber-purple" />
              </motion.div>

              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cyber-purple sm:text-xs">
                Career Journey
              </span>
            </div>

            <div className="mt-3 flex items-end justify-between gap-6">
              <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                Experience
              </h2>

              <span className="hidden pb-1 text-xs text-muted-foreground sm:block">
                Click any folder to open · expand for full details
              </span>
            </div>

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 h-px bg-linear-to-r from-cyber-purple to-transparent"
            />
          </motion.div>

          {/* THREE SEPARATE LARGER INTERACTIVE FOLDERS */}
          <div className="grid grid-cols-1 gap-20 md:grid-cols-3 md:gap-10">
            {experiences.map((experience, index) => {
              const isOpen = openId === experience.id
              const isCurrent = experience.status === "Current"
              const isUpcoming = experience.status === "Upcoming"

              return (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className={cn(
                    "relative flex flex-col items-center pt-12",
                    isOpen ? "z-30" : "z-10"
                  )}
                >
                  <div className="flex min-h-[225px] items-center justify-center sm:min-h-[290px]">
                    <Folder
                      label={experience.tabLabel}
                      items={buildExperiencePages(experience)}
                      mode="flap"
                      variant="glass"
                      layout="spread"
                      color={experience.folderColor}
                      paperColor="#f8fafc"
                      theme="dark"
                      size={isMobile ? 0.96 : 1.32}
                      openOn="click"
                      open={isOpen}
                      onOpenChange={(next) => {
                        setOpenId((curr) =>
                          next
                            ? experience.id
                            : curr === experience.id
                              ? null
                              : curr
                        )
                      }}
                      draggable={!isMobile}
                      zoomOnClick
                      peek={!isMobile}
                      intro
                    />
                  </div>

                  {/* Info + Badges + Expand Button below folder */}
                  <div className="mt-6 flex max-w-sm flex-col items-center text-center space-y-2">
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium",
                          isCurrent
                            ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                            : isUpcoming
                              ? "border-cyber-purple/30 bg-cyber-purple/10 text-cyber-purple"
                              : "border-white/10 bg-white/[0.03] text-muted-foreground"
                        )}
                      >
                        {isCurrent ? (
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          </span>
                        ) : isUpcoming ? (
                          <Clock3 className="h-3 w-3" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {experience.status}
                      </span>

                      {experience.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.2)]">
                          <Crown className="h-3 w-3" />
                          {experience.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                      {experience.role}
                    </h3>
                    <p className="text-sm font-medium text-cyber-purple/90">
                      {experience.company}
                    </p>
                    <p className="text-xs font-mono text-muted-foreground/75">
                      {experience.duration} · {experience.location}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setExpandedExperience(experience)}
                        className="min-h-0 min-w-0 inline-flex items-center gap-1.5 rounded-full border border-cyber-purple/35 bg-cyber-purple/10 px-3.5 py-1.5 text-xs font-semibold text-cyber-purple transition hover:border-cyber-purple/60 hover:bg-cyber-purple/20 cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Expand Details</span>
                      </button>

                      <a
                        href={experience.project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-0 min-w-0 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-white/35 hover:bg-white/[0.1] cursor-pointer"
                      >
                        <FaGithub className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>

                      {experience.project.live && (
                        <a
                          href={experience.project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-0 min-w-0 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 transition hover:border-emerald-400/60 hover:bg-emerald-400/20 cursor-pointer"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>Live</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}

                      {experience.linkedin && (
                        <a
                          href={experience.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-0 min-w-0 inline-flex items-center gap-1.5 rounded-full border border-[#0A66C2]/40 bg-[#0A66C2]/15 px-3.5 py-1.5 text-xs font-semibold text-sky-300 transition hover:bg-[#0A66C2]/30 cursor-pointer"
                        >
                          <FaLinkedin className="h-3.5 w-3.5" />
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <p className="mt-14 text-center text-[11px] text-muted-foreground/70">
            Click a folder to open · click Expand Details to read full role &amp; skills
          </p>
        </div>
      </Container>

      <ExperienceDetailModal
        experience={expandedExperience}
        onClose={() => setExpandedExperience(null)}
      />
    </SectionWrapper>
  )
})

ExperienceSection.displayName = "ExperienceSection"

export { ExperienceSection }
