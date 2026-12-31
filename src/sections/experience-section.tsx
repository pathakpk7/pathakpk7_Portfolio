"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Sparkles,
} from "lucide-react"
import { FaLinkedin } from "react-icons/fa"

import { Container, SectionWrapper } from "@/components/layout"
import Folder, { type FolderItem } from "@/components/ui/folder"
import { cn } from "@/lib/utils"

/* =========================================================
   TYPES
   ========================================================= */

interface Experience {
  id: number
  role: string
  company: string
  tabLabel: string
  type: string
  duration: string
  location: string
  status: "Current" | "Completed" | "Upcoming"
  description: string
  skills: string[]
  linkedin?: string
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
    linkedin: "",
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
    folderColor: "#6366f1",
    icon: BrainCircuit,
  },
]

/* =========================================================
   FOLDER DOCUMENT PAGES FOR EACH EXPERIENCE
   ========================================================= */

function buildExperiencePages(experience: Experience): FolderItem[] {
  const Icon = experience.icon
  const isCurrent = experience.status === "Current"

  return [
    {
      content: (
        <div className="flex h-full w-full flex-col justify-between bg-[#f8fafc] p-3 text-[#0f172a]">
          <div className="flex items-start justify-between gap-1.5">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-900/10 text-slate-800">
              <Icon className="h-3.5 w-3.5" />
            </div>
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wider",
                isCurrent
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-200 text-slate-700"
              )}
            >
              {experience.status}
            </span>
          </div>

          <div className="my-auto space-y-1">
            <p className="text-[7px] font-bold uppercase tracking-widest text-indigo-600">
              {experience.type}
            </p>
            <h4 className="text-[10px] font-extrabold leading-tight text-slate-900">
              {experience.role}
            </h4>
            <p className="text-[8.5px] font-semibold text-slate-600">
              {experience.company}
            </p>
          </div>

          <div className="space-y-0.5 border-t border-slate-200 pt-1.5 text-[7px] text-slate-500">
            <div className="flex items-center gap-1">
              <CalendarDays className="h-2.5 w-2.5 shrink-0" />
              <span>{experience.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-2.5 w-2.5 shrink-0" />
              <span>{experience.location}</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      content: (
        <div className="flex h-full w-full flex-col justify-between bg-[#f8fafc] p-3 text-[#0f172a]">
          <p className="text-[7px] font-bold uppercase tracking-widest text-sky-600">
            Overview
          </p>
          <p className="my-auto text-[7.8px] leading-[1.35] text-slate-700 line-clamp-[9]">
            {experience.description}
          </p>
          <p className="border-t border-slate-200 pt-1 text-[6.5px] font-semibold uppercase tracking-wider text-slate-400">
            {experience.company}
          </p>
        </div>
      ),
    },
    {
      content: (
        <div className="flex h-full w-full flex-col justify-between bg-[#f8fafc] p-3 text-[#0f172a]">
          <div className="space-y-1.5">
            <p className="text-[7px] font-bold uppercase tracking-widest text-violet-600">
              Skills
            </p>
            <div className="flex flex-wrap gap-1">
              {experience.skills.slice(0, 7).map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[6.5px] font-medium text-slate-700"
                >
                  {skill}
                </span>
              ))}
              {experience.skills.length > 7 && (
                <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[6.5px] font-semibold text-slate-600">
                  +{experience.skills.length - 7}
                </span>
              )}
            </div>
          </div>

          {experience.linkedin ? (
            <a
              href={experience.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center justify-center gap-1 rounded-md bg-[#0A66C2] px-2 py-1 text-[7px] font-semibold text-white transition hover:bg-[#084f96]"
            >
              <FaLinkedin className="h-2.5 w-2.5" />
              <span>LinkedIn Post</span>
              <ArrowUpRight className="h-2.5 w-2.5" />
            </a>
          ) : (
            <div className="border-t border-slate-200 pt-1 text-[6.5px] font-medium text-slate-400">
              In progress · {experience.duration}
            </div>
          )}
        </div>
      ),
    },
  ]
}

/* =========================================================
   EXPERIENCE SECTION
   ========================================================= */

const ExperienceSection = React.forwardRef<
  React.ElementRef<typeof SectionWrapper>,
  Omit<React.ComponentPropsWithoutRef<typeof SectionWrapper>, "children">
>(({ className, ...props }, ref) => {
  const [openId, setOpenId] = React.useState<number | null>(null)

  return (
    <SectionWrapper
      ref={ref}
      id="experience"
      className={cn(
        "relative w-full overflow-x-clip overflow-y-visible py-16 sm:py-20 lg:py-24",
        className
      )}
      {...props}
    >
      {/* AMBIENT BACKGROUND */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[20%] h-56 w-56 rounded-full bg-cyber-blue/[0.035] blur-[100px]"
        animate={{ x: [0, 25, 0], y: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[10%] right-[8%] h-64 w-64 rounded-full bg-cyber-purple/[0.045] blur-[110px]"
        animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <Container size="full" className="relative z-10">
        <div className="mx-auto w-full max-w-6xl">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="mb-12 sm:mb-16"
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
                Click any folder to open · click a page to zoom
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

          {/* THREE SEPARATE INTERACTIVE FOLDERS */}
          <div className="grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-8">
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
                    "relative flex flex-col items-center pt-10",
                    isOpen ? "z-30" : "z-10"
                  )}
                >
                  <div className="flex min-h-[210px] items-center justify-center">
                    <Folder
                      label={experience.tabLabel}
                      items={buildExperiencePages(experience)}
                      mode="flap"
                      variant="glass"
                      layout="spread"
                      color={experience.folderColor}
                      paperColor="#f8fafc"
                      theme="dark"
                      size={1.08}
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
                      draggable
                      zoomOnClick
                      peek
                      intro
                    />
                  </div>

                  {/* Compact label below folder */}
                  <div className="mt-5 text-center space-y-1.5">
                    <div className="flex items-center justify-center gap-2">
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
                      <span className="text-[11px] font-mono text-muted-foreground/75">
                        {experience.duration}
                      </span>
                    </div>

                    <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">
                      {experience.role}
                    </h3>
                    <p className="text-xs font-medium text-cyber-purple/90">
                      {experience.company}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <p className="mt-12 text-center text-[11px] text-muted-foreground/70">
            Click a folder to open · drag documents out or click any page to zoom in
          </p>
        </div>
      </Container>
    </SectionWrapper>
  )
})

ExperienceSection.displayName = "ExperienceSection"

export { ExperienceSection }
