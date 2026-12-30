"use client"

import * as React from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  ExternalLink,
  Feather,
  Tag,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Container, SectionWrapper } from "@/components/layout"
import { curatedBlogPosts, BLOG_CONFIG, type BlogPost } from "@/data/blogs"

/* =========================================================
   THEPATHAK.TECH QUILL & BOT EMBLEM (LAST PAGE ICON)
   ========================================================= */

function QuillBotEmblem({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#8b5a2b]/45 bg-[#efe5d0] shadow-[inset_0_2px_10px_rgba(139,90,43,0.18),0_8px_24px_rgba(44,29,14,0.18)]",
        className
      )}
    >
      <svg
        viewBox="0 0 96 96"
        className="h-16 w-16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="ThePathak.tech quill and bot emblem"
      >
        {/* Inner decorative ring */}
        <circle
          cx="48"
          cy="48"
          r="42"
          stroke="#8b5a2b"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />

        {/* Minimalist Bot Head */}
        <rect
          x="22"
          y="36"
          width="36"
          height="28"
          rx="8"
          fill="#26190f"
          stroke="#8b5a2b"
          strokeWidth="2.5"
        />
        {/* Antenna */}
        <line
          x1="40"
          y1="25"
          x2="40"
          y2="36"
          stroke="#8b5a2b"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="40" cy="23" r="3.5" fill="#d97706" />
        {/* Bot Eyes */}
        <circle cx="33" cy="49" r="3.5" fill="#67e8f9" />
        <circle cx="47" cy="49" r="3.5" fill="#67e8f9" />
        {/* Bot Smile */}
        <path
          d="M34 57C36.5 59.2 43.5 59.2 46 57"
          stroke="#e7d7bc"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Classic Feather Quill crossing from bottom-left to top-right */}
        <path
          d="M78 16C64 17 51 27 46 42L60 56C72 45 79 31 78 16Z"
          fill="#b45309"
          fillOpacity="0.92"
          stroke="#3b2310"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Quill central spine */}
        <path
          d="M76 19C65 31 54 46 42 68"
          stroke="#fef3c7"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Quill nib */}
        <path
          d="M42 68L36 78"
          stroke="#26190f"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Subtle feather cuts */}
        <path
          d="M66 28L72 28M60 36L69 36M54 45L63 45"
          stroke="#3b2310"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
      </svg>
    </div>
  )
}

/* =========================================================
   CORNER BRACKET FRAME (MATCHING REFERENCE IMAGE)
   ========================================================= */

function FramedBookImage({
  src,
  alt,
  href,
  label,
}: {
  src: string
  alt: string
  href: string
  label: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-xl border border-[#2c1d0e]/25 bg-[#120d09] p-2 shadow-[0_12px_30px_rgba(36,24,12,0.22)]"
    >
      {/* 4 Gold Corner Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 z-20 h-4 w-4 border-l-2 border-t-2 border-[#d4a24c]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 top-1.5 z-20 h-4 w-4 border-r-2 border-t-2 border-[#d4a24c]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-4 w-4 border-b-2 border-l-2 border-[#d4a24c]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 h-4 w-4 border-b-2 border-r-2 border-[#d4a24c]"
      />

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 92vw, 44vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
        />
        <span className="absolute bottom-2.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[10px] font-medium tracking-wide text-amber-100 backdrop-blur-sm transition group-hover:bg-black/90">
          {label}
        </span>
      </div>
    </a>
  )
}

/* =========================================================
   ARTICLE SPREAD (LEFT + RIGHT PAGE)
   ========================================================= */

function ArticleSpread({
  post,
  spreadIndex,
  totalArticles,
}: {
  post: BlogPost
  spreadIndex: number
  totalArticles: number
}) {
  const leftPage = spreadIndex * 2 + 1
  const rightPage = leftPage + 1
  const firstChar = post.description.charAt(0)
  const useDropCap = /^[A-Za-z]$/.test(firstChar)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      {/* LEFT PAGE */}
      <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div className="space-y-4">
          <FramedBookImage
            src={post.image}
            alt={post.title}
            href={post.url}
            label="Click to Read Article"
          />

          {/* Metadata strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b533b]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CalendarDays className="h-3.5 w-3.5 text-[#9a6324]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock3 className="h-3.5 w-3.5 text-[#9a6324]" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Tag className="h-3.5 w-3.5 text-[#9a6324]" />
              {post.category}
            </span>
          </div>

          {/* Quote / Highlight box */}
          <div className="rounded-xl border border-[#d6c7ac] bg-[#efe6d2] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
            <p className="font-serif text-sm italic leading-relaxed text-[#2f2013]">
              &ldquo;{BLOG_CONFIG.sectionQuote}&rdquo;
            </p>
            <p className="mt-2 text-right font-serif text-xs font-semibold text-[#8b4513]">
              — {BLOG_CONFIG.blogName}
            </p>
          </div>
        </div>

        {/* Left Page Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[#d8cbb2] pt-3 text-[10px] font-serif uppercase tracking-[0.16em] text-[#7e674f]">
          <span>{BLOG_CONFIG.blogName} · Archive</span>
          <span className="font-semibold text-[#5b432c]">Page {leftPage}</span>
        </div>
      </div>

      {/* RIGHT PAGE */}
      <div className="relative flex flex-col justify-between border-t border-[#d8cbb2] p-6 sm:p-8 md:border-l md:border-t-0 lg:p-10">
        {/* Center spine shadow on desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-8 bg-gradient-to-r from-[#3a2612]/12 via-[#3a2612]/4 to-transparent md:block"
        />

        <div className="relative space-y-4">
          {/* Article Title */}
          <div>
            <h3 className="font-serif text-xl font-bold uppercase leading-tight tracking-tight text-[#1e140c] sm:text-2xl">
              {post.title}
            </h3>
            <p className="mt-1.5 font-serif text-xs italic text-[#6e553d] sm:text-sm">
              {post.category} · Published {post.date}
            </p>
          </div>

          {/* Editorial Context Box */}
          <div className="rounded-lg border border-[#d6c7ac] bg-[#eee4cf] px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b5a2b]">
              Featured Topics
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(post.tags ?? [post.category]).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#cbb796] bg-[#f7f1e3] px-2.5 py-0.5 text-[11px] font-medium text-[#4e3823]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Drop Cap Description */}
          <div className="font-serif text-sm leading-7 text-[#2b1d12] sm:text-[15px]">
            {useDropCap ? (
              <p>
                <span className="float-left mr-2 mt-1 font-serif text-5xl font-bold leading-[0.8] text-[#8b4513]">
                  {firstChar}
                </span>
                {post.description.slice(1)}
              </p>
            ) : (
              <p>{post.description}</p>
            )}
          </div>

          {/* Read Article Footer Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5c4632]">
              <Feather className="h-3.5 w-3.5 text-[#9a6324]" />
              Original Essay
            </span>

            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/read inline-flex items-center gap-1.5 rounded-full border border-[#8b5a2b]/40 bg-[#8b5a2b]/10 px-4 py-1.5 text-xs font-semibold text-[#5b3416] transition hover:border-[#8b5a2b] hover:bg-[#8b5a2b] hover:text-[#fdf7ea]"
            >
              <span>Read Full Article</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/read:-translate-y-0.5 group-hover/read:translate-x-0.5" />
            </a>
          </div>
        </div>

        {/* Right Page Footer */}
        <div className="relative mt-6 flex items-center justify-between border-t border-[#d8cbb2] pt-3 text-[10px] font-serif uppercase tracking-[0.16em] text-[#7e674f]">
          <span>
            Article {spreadIndex + 1} of {totalArticles}
          </span>
          <span className="font-semibold text-[#5b432c]">Page {rightPage}</span>
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   LAST SPREAD (SEE MORE + QUILL & BOT EMBLEM)
   ========================================================= */

function SeeMoreSpread({
  leftPage,
  rightPage,
}: {
  leftPage: number
  rightPage: number
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      {/* LEFT PAGE */}
      <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:p-10">
        <div className="space-y-4">
          <FramedBookImage
            src="/projects/pathak-blog/thumbnail.png"
            alt="ThePathak.tech blog preview"
            href={BLOG_CONFIG.blogUrl}
            label="Visit ThePathak.tech"
          />

          <div className="rounded-xl border border-[#d6c7ac] bg-[#efe6d2] p-4 text-center">
            <p className="font-serif text-sm italic text-[#2f2013]">
              &ldquo;{BLOG_CONFIG.sectionDescription}&rdquo;
            </p>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b4513]">
              {BLOG_CONFIG.blogName}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#d8cbb2] pt-3 text-[10px] font-serif uppercase tracking-[0.16em] text-[#7e674f]">
          <span>{BLOG_CONFIG.blogName} · Archive</span>
          <span className="font-semibold text-[#5b432c]">Page {leftPage}</span>
        </div>
      </div>

      {/* RIGHT PAGE — QUILL & BOT ICON + SEE MORE */}
      <div className="relative flex flex-col justify-between border-t border-[#d8cbb2] p-6 sm:p-8 md:border-l md:border-t-0 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-8 bg-gradient-to-r from-[#3a2612]/12 via-[#3a2612]/4 to-transparent md:block"
        />

        <div className="relative my-auto flex flex-col items-center py-4 text-center space-y-4">
          <QuillBotEmblem />

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b5a2b]">
              {BLOG_CONFIG.ctaHeading}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#1e140c] sm:text-3xl">
              {BLOG_CONFIG.blogName}
            </h3>
          </div>

          <p className="max-w-sm font-serif text-sm leading-relaxed text-[#4f3a25]">
            {BLOG_CONFIG.ctaDescription}
          </p>

          <a
            href={BLOG_CONFIG.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#5b3416] bg-[#26190f] px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#f7ebd2] shadow-[0_10px_25px_rgba(38,25,15,0.28)] transition hover:scale-[1.03] hover:bg-[#3d2817]"
          >
            <Feather className="h-4 w-4 text-[#e0b25c]" />
            <span>See More on {BLOG_CONFIG.blogName}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#e0b25c] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="relative mt-6 flex items-center justify-between border-t border-[#d8cbb2] pt-3 text-[10px] font-serif uppercase tracking-[0.16em] text-[#7e674f]">
          <span>Final Chapter</span>
          <span className="font-semibold text-[#5b432c]">Page {rightPage}</span>
        </div>
      </div>
    </div>
  )
}

/* =========================================================
   BLOG SECTION (INTERACTIVE TWO-PAGE FOLIO BOOK)
   ========================================================= */

export const BlogSection = React.forwardRef<
  React.ElementRef<typeof SectionWrapper>,
  Omit<React.ComponentPropsWithoutRef<typeof SectionWrapper>, "children">
>(({ className, ...props }, ref) => {
  const totalArticles = curatedBlogPosts.length
  const totalSpreads = totalArticles + 1 // +1 for the final See More spread
  const totalPages = totalSpreads * 2

  const [spreadIndex, setSpreadIndex] = React.useState(0)
  const [direction, setDirection] = React.useState(1)

  const goPrev = () => {
    if (spreadIndex <= 0) return
    setDirection(-1)
    setSpreadIndex((prev) => prev - 1)
  }

  const goNext = () => {
    if (spreadIndex >= totalSpreads - 1) return
    setDirection(1)
    setSpreadIndex((prev) => prev + 1)
  }

  const currentPost = curatedBlogPosts[spreadIndex]
  const leftPage = spreadIndex * 2 + 1
  const rightPage = leftPage + 1

  return (
    <SectionWrapper
      ref={ref}
      id="blogs"
      className={cn("relative overflow-hidden py-14 sm:py-18 lg:py-20", className)}
      {...props}
    >
      {/* Background ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-[15%] top-[10%] h-[340px] w-[340px] rounded-full bg-amber-500/[0.04] blur-[130px]" />
        <div className="absolute right-[10%] bottom-[15%] h-[360px] w-[360px] rounded-full bg-cyan-500/[0.05] blur-[140px]" />
      </div>

      <Container size="cinematic" className="relative z-10 max-w-6xl">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col items-center text-center sm:mb-10"
        >
          <motion.div
            whileHover={{ scale: 1.08, rotate: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative mb-2.5 flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/30 bg-background/60 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.15)]"
          >
            <div className="absolute inset-0 bg-linear-to-br from-cyan-400/15 to-violet-500/15" />
            <Feather className="relative z-10 h-5 w-5 text-cyan-400" />
          </motion.div>

          <h2 className="text-2xl font-black uppercase tracking-[0.14em] text-foreground sm:text-4xl lg:text-5xl">
            {BLOG_CONFIG.sectionTitle}
          </h2>

          <p className="mt-2 max-w-xl text-sm font-light italic tracking-wide text-cyan-300/90 sm:text-base">
            &ldquo;{BLOG_CONFIG.sectionQuote}&rdquo;
          </p>

          <div className="mt-3 h-px w-24 bg-linear-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(6,182,212,0.8)]" />
        </motion.div>

        {/* OPEN TWO-PAGE FOLIO BOOK */}
        <div className="relative mx-auto w-full max-w-5xl">
          {/* Outer stacked paper border shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 inset-x-3 h-4 rounded-b-2xl border border-[#b9a582]/40 bg-[#e6dac0]"
          />

          <div
            className="relative overflow-hidden rounded-2xl border border-[#c9b796] bg-[#f7f1e3] text-[#26190f] shadow-[0_28px_80px_rgba(0,0,0,0.58)]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(120, 92, 62, 0.14) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
              perspective: "1800px",
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={spreadIndex}
                custom={direction}
                initial={{
                  opacity: 0,
                  rotateY: direction > 0 ? 12 : -12,
                  scale: 0.99,
                }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{
                  opacity: 0,
                  rotateY: direction > 0 ? -12 : 12,
                  scale: 0.99,
                }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {currentPost ? (
                  <ArticleSpread
                    post={currentPost}
                    spreadIndex={spreadIndex}
                    totalArticles={totalArticles}
                  />
                ) : (
                  <SeeMoreSpread leftPage={leftPage} rightPage={rightPage} />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Decorative curled bottom-right page corner trigger */}
            {spreadIndex < totalSpreads - 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Flip to next page"
                title="Flip to next page"
                className="min-h-0 min-w-0 group absolute bottom-0 right-0 z-30 h-14 w-14 cursor-pointer overflow-hidden focus:outline-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 block h-0 w-0 border-b-[52px] border-l-[52px] border-b-[#1e150e] border-l-[#dfd2b8] shadow-[-4px_-4px_12px_rgba(38,25,15,0.28)] transition-transform duration-200 group-hover:scale-110 origin-bottom-right"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 block h-0 w-0 border-b-[50px] border-l-[50px] border-b-transparent border-l-[#f3ead6] opacity-90"
                />
              </button>
            )}
          </div>

          {/* BOTTOM NAVIGATION CONTROLS */}
          <div className="mt-6 flex items-center justify-center gap-5 sm:gap-8">
            <button
              type="button"
              onClick={goPrev}
              disabled={spreadIndex === 0}
              aria-label="Previous spread"
              className={cn(
                "min-h-0 min-w-0 flex h-11 w-11 items-center justify-center rounded-full border transition-all cursor-pointer",
                spreadIndex === 0
                  ? "border-white/10 bg-white/[0.04] text-white/25 cursor-not-allowed"
                  : "border-white/20 bg-[#12161f] text-white hover:border-[#d4a24c] hover:text-[#e6c17a] shadow-lg"
              )}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="text-center">
              <p className="font-serif text-xs font-semibold tracking-wide text-[#e0b86c] sm:text-sm">
                {BLOG_CONFIG.blogName} · Pages {leftPage}–{rightPage} /{" "}
                {totalPages}
              </p>
              <p className="mt-0.5 text-[10px] text-muted-foreground/70">
                Click the page corner or use arrow buttons
              </p>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={spreadIndex >= totalSpreads - 1}
              aria-label="Next spread"
              className={cn(
                "min-h-0 min-w-0 flex h-11 w-11 items-center justify-center rounded-full border transition-all cursor-pointer",
                spreadIndex >= totalSpreads - 1
                  ? "border-white/10 bg-white/[0.04] text-white/25 cursor-not-allowed"
                  : "border-white/20 bg-[#12161f] text-white hover:border-[#d4a24c] hover:text-[#e6c17a] shadow-lg"
              )}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  )
})

BlogSection.displayName = "BlogSection"
