import type { AboutData } from "@/data/about"

const CARD_W = 1024
const CARD_H = 1440

function drawCardBase(
  ctx: CanvasRenderingContext2D,
  accentPrimary: string,
  accentSecondary: string
) {
  // Base background
  const bg = ctx.createLinearGradient(0, 0, CARD_W, CARD_H)
  bg.addColorStop(0, "#0b1324")
  bg.addColorStop(0.5, "#070c16")
  bg.addColorStop(1, "#0d1022")
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  // Subtle ambient glows
  const glow1 = ctx.createRadialGradient(220, 260, 10, 220, 260, 520)
  glow1.addColorStop(0, accentPrimary)
  glow1.addColorStop(1, "rgba(0,0,0,0)")
  ctx.fillStyle = glow1
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  const glow2 = ctx.createRadialGradient(840, 1180, 10, 840, 1180, 540)
  glow2.addColorStop(0, accentSecondary)
  glow2.addColorStop(1, "rgba(0,0,0,0)")
  ctx.fillStyle = glow2
  ctx.fillRect(0, 0, CARD_W, CARD_H)

  // Subtle grid pattern
  ctx.strokeStyle = "rgba(255,255,255,0.035)"
  ctx.lineWidth = 1
  for (let x = 0; x <= CARD_W; x += 64) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, CARD_H)
    ctx.stroke()
  }
  for (let y = 0; y <= CARD_H; y += 64) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(CARD_W, y)
    ctx.stroke()
  }

  // Inner border frame
  ctx.strokeStyle = "rgba(255,255,255,0.12)"
  ctx.lineWidth = 3
  ctx.strokeRect(28, 28, CARD_W - 56, CARD_H - 56)
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ")
  let line = ""
  let cursorY = y

  for (let i = 0; i < words.length; i++) {
    const word = words[i] ?? ""
    const testLine = line ? `${line} ${word}` : word
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, cursorY)
      line = word
      cursorY += lineHeight
    } else {
      line = testLine
    }
  }
  if (line) {
    ctx.fillText(line, x, cursorY)
    cursorY += lineHeight
  }
  return cursorY
}

function drawPillGroup(
  ctx: CanvasRenderingContext2D,
  items: string[],
  startX: number,
  startY: number,
  maxWidth: number,
  strokeColor: string,
  fillColor: string,
  textColor: string
): number {
  ctx.font = "600 24px Inter, system-ui, sans-serif"
  let x = startX
  let y = startY
  const pillH = 44
  const gapX = 14
  const gapY = 14

  for (const item of items) {
    const textW = ctx.measureText(item).width
    const pillW = textW + 32
    if (x + pillW > startX + maxWidth && x > startX) {
      x = startX
      y += pillH + gapY
    }

    ctx.fillStyle = fillColor
    ctx.strokeStyle = strokeColor
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, y, pillW, pillH, 22)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = textColor
    ctx.fillText(item, x + 16, y + 30)
    x += pillW + gapX
  }

  return y + pillH
}

export async function generateLanyardFrontDataUrl(
  profileImageSrc: string,
  name: string,
  role: string
): Promise<string> {
  const canvas = document.createElement("canvas")
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext("2d")
  if (!ctx) return profileImageSrc

  drawCardBase(
    ctx,
    "rgba(34, 211, 238, 0.16)",
    "rgba(168, 85, 247, 0.18)"
  )

  // Load portrait image
  const img = await new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image()
    image.crossOrigin = "anonymous"
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = profileImageSrc
  })

  // Top subtle badge label below slot
  ctx.fillStyle = "rgba(103, 232, 249, 0.85)"
  ctx.font = "600 22px 'JetBrains Mono', monospace"
  ctx.fillText("PORTFOLIO PASS", 72, 165)

  // Draw portrait cleanly
  if (img) {
    const targetH = 870
    const scale = targetH / img.height
    const drawW = img.width * scale
    const drawX = (CARD_W - drawW) / 2
    const drawY = 200

    // Soft halo behind portrait
    const halo = ctx.createRadialGradient(
      CARD_W / 2,
      drawY + targetH * 0.45,
      40,
      CARD_W / 2,
      drawY + targetH * 0.45,
      420
    )
    halo.addColorStop(0, "rgba(34, 211, 238, 0.22)")
    halo.addColorStop(1, "rgba(0, 0, 0, 0)")
    ctx.fillStyle = halo
    ctx.fillRect(0, 160, CARD_W, 920)

    ctx.drawImage(img, drawX, drawY, drawW, targetH)
  }

  // Bottom gradient fade for crisp text contrast
  const fade = ctx.createLinearGradient(0, 920, 0, CARD_H)
  fade.addColorStop(0, "rgba(7, 12, 22, 0)")
  fade.addColorStop(0.35, "rgba(7, 12, 22, 0.88)")
  fade.addColorStop(1, "rgba(7, 12, 22, 0.98)")
  ctx.fillStyle = fade
  ctx.fillRect(28, 920, CARD_W - 56, CARD_H - 948)

  // Divider line
  const lineGrad = ctx.createLinearGradient(72, 0, CARD_W - 72, 0)
  lineGrad.addColorStop(0, "rgba(34, 211, 238, 0.7)")
  lineGrad.addColorStop(1, "rgba(168, 85, 247, 0.7)")
  ctx.fillStyle = lineGrad
  ctx.fillRect(72, 1105, CARD_W - 144, 2)

  // Name & role
  ctx.fillStyle = "#f8fafc"
  ctx.font = "800 58px Inter, system-ui, sans-serif"
  ctx.fillText(name.toUpperCase(), 72, 1185)

  ctx.fillStyle = "#67e8f9"
  ctx.font = "500 28px Inter, system-ui, sans-serif"
  ctx.fillText(role, 72, 1238)

  // Footer flip hint
  ctx.fillStyle = "rgba(255,255,255,0.55)"
  ctx.font = "500 23px 'JetBrains Mono', monospace"
  ctx.fillText("CLICK CARD TO FLIP FOR ABOUT ME  ↻", 72, 1345)

  return canvas.toDataURL("image/png")
}

export function generateLanyardBackDataUrl(about: AboutData): string {
  const canvas = document.createElement("canvas")
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext("2d")
  if (!ctx) return ""

  drawCardBase(
    ctx,
    "rgba(168, 85, 247, 0.16)",
    "rgba(34, 211, 238, 0.16)"
  )

  const padX = 72
  const maxW = CARD_W - padX * 2

  // Header
  ctx.fillStyle = "#22d3ee"
  ctx.font = "700 24px 'JetBrains Mono', monospace"
  ctx.fillText("ABOUT ME", padX, 165)

  ctx.fillStyle = "#ffffff"
  ctx.font = "800 50px Inter, system-ui, sans-serif"
  ctx.fillText(about.name, padX, 230)

  ctx.fillStyle = "#94a3b8"
  ctx.font = "500 26px Inter, system-ui, sans-serif"
  ctx.fillText(about.role, padX, 276)

  // Accent divider
  const div = ctx.createLinearGradient(padX, 0, CARD_W - padX, 0)
  div.addColorStop(0, "rgba(34, 211, 238, 0.65)")
  div.addColorStop(1, "rgba(168, 85, 247, 0.2)")
  ctx.fillStyle = div
  ctx.fillRect(padX, 310, maxW, 2)

  // Intro & background
  ctx.fillStyle = "#e2e8f0"
  ctx.font = "400 28px Inter, system-ui, sans-serif"
  let y = wrapText(ctx, about.shortIntro, padX, 370, maxW, 40)

  y += 18
  ctx.fillStyle = "#94a3b8"
  ctx.font = "400 26px Inter, system-ui, sans-serif"
  y = wrapText(ctx, about.background, padX, y, maxW, 38)

  // Focus Areas
  y += 32
  ctx.fillStyle = "#c084fc"
  ctx.font = "700 21px 'JetBrains Mono', monospace"
  ctx.fillText("FOCUS AREAS", padX, y)
  y = drawPillGroup(
    ctx,
    about.focusAreas,
    padX,
    y + 18,
    maxW,
    "rgba(168, 85, 247, 0.4)",
    "rgba(168, 85, 247, 0.12)",
    "#e9d5ff"
  )

  // Currently Building
  y += 42
  ctx.fillStyle = "#67e8f9"
  ctx.font = "700 21px 'JetBrains Mono', monospace"
  ctx.fillText("CURRENTLY BUILDING", padX, y)
  y = drawPillGroup(
    ctx,
    about.currentlyBuilding,
    padX,
    y + 18,
    maxW,
    "rgba(34, 211, 238, 0.35)",
    "rgba(34, 211, 238, 0.1)",
    "#cffafe"
  )

  // Approach footer
  ctx.fillStyle = "rgba(255,255,255,0.1)"
  ctx.fillRect(padX, 1280, maxW, 2)

  ctx.fillStyle = "#94a3b8"
  ctx.font = "600 22px 'JetBrains Mono', monospace"
  ctx.fillText("APPROACH", padX, 1338)

  ctx.fillStyle = "#f8fafc"
  ctx.font = "600 26px Inter, system-ui, sans-serif"
  ctx.fillText(about.approach.join("  →  "), padX + 165, 1338)

  return canvas.toDataURL("image/png")
}
