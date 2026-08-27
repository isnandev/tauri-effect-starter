import { Globe } from "@/components/icons"
import { useState, useId, useRef, useEffect } from "react"

export interface DataPoint {
  date: string
  fullDate: string
  barValue: number // 0 - 100
  lineValue: number // 0 - 100
  sales: string
  bounceRate: string
  topReferrer: {
    name: string
    visitors: number
    percentage: number
  }
  note?: string
}

// Generate the 79-day dataset spanning May 2 – Jul 19 matching the reference style
const CHART_DATA: DataPoint[] = [
  { date: "May 2", fullDate: "May 2, 2026", barValue: 32, lineValue: 0, sales: "$8,920", bounceRate: "32.0%", topReferrer: { name: "direct / none", visitors: 210, percentage: 31 } },
  { date: "May 3", fullDate: "May 3, 2026", barValue: 40, lineValue: 0, sales: "$9,450", bounceRate: "40.0%", topReferrer: { name: "google.com", visitors: 245, percentage: 34 } },
  { date: "May 4", fullDate: "May 4, 2026", barValue: 48, lineValue: 0, sales: "$11,200", bounceRate: "48.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 290, percentage: 35 } },
  { date: "May 5", fullDate: "May 5, 2026", barValue: 36, lineValue: 0, sales: "$14,250", bounceRate: "36.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 312, percentage: 37 }, note: "X launch on 28.5.26" },
  { date: "May 6", fullDate: "May 6, 2026", barValue: 44, lineValue: 0, sales: "$10,800", bounceRate: "44.0%", topReferrer: { name: "twitter.com/x", visitors: 260, percentage: 33 } },
  { date: "May 7", fullDate: "May 7, 2026", barValue: 42, lineValue: 0, sales: "$10,100", bounceRate: "42.0%", topReferrer: { name: "google.com", visitors: 230, percentage: 30 } },
  { date: "May 8", fullDate: "May 8, 2026", barValue: 38, lineValue: 0, sales: "$9,800", bounceRate: "38.0%", topReferrer: { name: "google.com", visitors: 215, percentage: 29 } },
  { date: "May 9", fullDate: "May 9, 2026", barValue: 45, lineValue: 0, sales: "$11,500", bounceRate: "45.0%", topReferrer: { name: "direct", visitors: 280, percentage: 36 } },
  { date: "May 10", fullDate: "May 10, 2026", barValue: 42, lineValue: 0, sales: "$10,900", bounceRate: "42.0%", topReferrer: { name: "google.com", visitors: 250, percentage: 32 } },
  { date: "May 11", fullDate: "May 11, 2026", barValue: 39, lineValue: 0, sales: "$9,950", bounceRate: "39.0%", topReferrer: { name: "producthunt.com", visitors: 220, percentage: 28 } },
  { date: "May 12", fullDate: "May 12, 2026", barValue: 46, lineValue: 0, sales: "$12,100", bounceRate: "46.0%", topReferrer: { name: "github.com", visitors: 305, percentage: 38 } },
  { date: "May 13", fullDate: "May 13, 2026", barValue: 41, lineValue: 0, sales: "$10,400", bounceRate: "41.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 275, percentage: 34 } },
  { date: "May 14", fullDate: "May 14, 2026", barValue: 35, lineValue: 0, sales: "$8,900", bounceRate: "35.0%", topReferrer: { name: "google.com", visitors: 210, percentage: 27 } },
  { date: "May 15", fullDate: "May 15, 2026", barValue: 38, lineValue: 0, sales: "$9,650", bounceRate: "38.0%", topReferrer: { name: "direct", visitors: 230, percentage: 30 } },
  { date: "May 16", fullDate: "May 16, 2026", barValue: 44, lineValue: 0, sales: "$11,300", bounceRate: "44.0%", topReferrer: { name: "twitter.com/x", visitors: 290, percentage: 35 } },
  { date: "May 17", fullDate: "May 17, 2026", barValue: 39, lineValue: 0, sales: "$10,200", bounceRate: "39.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 240, percentage: 31 } },
  { date: "May 18", fullDate: "May 18, 2026", barValue: 33, lineValue: 0, sales: "$8,500", bounceRate: "33.0%", topReferrer: { name: "google.com", visitors: 195, percentage: 26 } },
  { date: "May 19", fullDate: "May 19, 2026", barValue: 30, lineValue: 0, sales: "$7,900", bounceRate: "30.0%", topReferrer: { name: "direct", visitors: 180, percentage: 25 } },
  { date: "May 20", fullDate: "May 20, 2026", barValue: 28, lineValue: 0, sales: "$7,400", bounceRate: "28.0%", topReferrer: { name: "google.com", visitors: 170, percentage: 24 } },
  { date: "May 21", fullDate: "May 21, 2026", barValue: 29, lineValue: 0, sales: "$7,650", bounceRate: "29.0%", topReferrer: { name: "producthunt.com", visitors: 185, percentage: 25 } },
  { date: "May 22", fullDate: "May 22, 2026", barValue: 31, lineValue: 0, sales: "$8,100", bounceRate: "31.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 200, percentage: 27 } },
  { date: "May 23", fullDate: "May 23, 2026", barValue: 34, lineValue: 0, sales: "$8,900", bounceRate: "34.0%", topReferrer: { name: "twitter.com/x", visitors: 220, percentage: 29 } },
  { date: "May 24", fullDate: "May 24, 2026", barValue: 36, lineValue: 0, sales: "$9,400", bounceRate: "36.0%", topReferrer: { name: "google.com", visitors: 235, percentage: 31 } },
  { date: "May 25", fullDate: "May 25, 2026", barValue: 37, lineValue: 0, sales: "$9,800", bounceRate: "37.0%", topReferrer: { name: "google.com", visitors: 240, percentage: 32 } },
  { date: "May 26", fullDate: "May 26, 2026", barValue: 35, lineValue: 0, sales: "$9,100", bounceRate: "35.0%", topReferrer: { name: "direct", visitors: 225, percentage: 30 } },
  { date: "May 27", fullDate: "May 27, 2026", barValue: 33, lineValue: 0, sales: "$8,600", bounceRate: "33.0%", topReferrer: { name: "producthunt.com", visitors: 205, percentage: 28 } },
  { date: "May 28", fullDate: "May 28, 2026", barValue: 31, lineValue: 0, sales: "$8,200", bounceRate: "31.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 190, percentage: 26 } },
  { date: "May 29", fullDate: "May 29, 2026", barValue: 28, lineValue: 0, sales: "$7,500", bounceRate: "28.0%", topReferrer: { name: "google.com", visitors: 175, percentage: 24 } },
  { date: "May 30", fullDate: "May 30, 2026", barValue: 30, lineValue: 0, sales: "$7,800", bounceRate: "30.0%", topReferrer: { name: "direct", visitors: 185, percentage: 25 } },
  { date: "May 31", fullDate: "May 31, 2026", barValue: 32, lineValue: 0, sales: "$8,300", bounceRate: "32.0%", topReferrer: { name: "google.com", visitors: 195, percentage: 27 } },
  { date: "Jun 1", fullDate: "Jun 1, 2026", barValue: 35, lineValue: 0, sales: "$9,200", bounceRate: "35.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 215, percentage: 29 } },
  { date: "Jun 2", fullDate: "Jun 2, 2026", barValue: 38, lineValue: 0, sales: "$10,000", bounceRate: "38.0%", topReferrer: { name: "twitter.com/x", visitors: 240, percentage: 31 } },
  { date: "Jun 3", fullDate: "Jun 3, 2026", barValue: 42, lineValue: 0, sales: "$11,100", bounceRate: "42.0%", topReferrer: { name: "google.com", visitors: 270, percentage: 34 } },
  { date: "Jun 4", fullDate: "Jun 4, 2026", barValue: 46, lineValue: 0, sales: "$12,300", bounceRate: "46.0%", topReferrer: { name: "google.com", visitors: 300, percentage: 36 } },
  { date: "Jun 5", fullDate: "Jun 5, 2026", barValue: 49, lineValue: 0, sales: "$13,200", bounceRate: "49.0%", topReferrer: { name: "producthunt.com", visitors: 325, percentage: 38 } },
  { date: "Jun 6", fullDate: "Jun 6, 2026", barValue: 51, lineValue: 0, sales: "$13,800", bounceRate: "51.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 340, percentage: 40 } },
  { date: "Jun 7", fullDate: "Jun 7, 2026", barValue: 52, lineValue: 0, sales: "$14,000", bounceRate: "52.0%", topReferrer: { name: "direct", visitors: 345, percentage: 41 } },
  { date: "Jun 8", fullDate: "Jun 8, 2026", barValue: 53, lineValue: 0, sales: "$14,200", bounceRate: "53.0%", topReferrer: { name: "google.com", visitors: 350, percentage: 42 } },
  { date: "Jun 9", fullDate: "Jun 9, 2026", barValue: 52, lineValue: 0, sales: "$13,900", bounceRate: "52.0%", topReferrer: { name: "twitter.com/x", visitors: 340, percentage: 40 } },
  { date: "Jun 10", fullDate: "Jun 10, 2026", barValue: 50, lineValue: 0, sales: "$13,400", bounceRate: "50.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 330, percentage: 39 } },
  { date: "Jun 11", fullDate: "Jun 11, 2026", barValue: 48, lineValue: 0, sales: "$12,800", bounceRate: "48.0%", topReferrer: { name: "google.com", visitors: 310, percentage: 37 } },
  { date: "Jun 12", fullDate: "Jun 12, 2026", barValue: 45, lineValue: 0, sales: "$11,900", bounceRate: "45.0%", topReferrer: { name: "direct", visitors: 290, percentage: 35 } },
  { date: "Jun 13", fullDate: "Jun 13, 2026", barValue: 43, lineValue: 0, sales: "$11,300", bounceRate: "43.0%", topReferrer: { name: "producthunt.com", visitors: 275, percentage: 34 } },
  { date: "Jun 14", fullDate: "Jun 14, 2026", barValue: 40, lineValue: 0, sales: "$10,500", bounceRate: "40.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 250, percentage: 32 } },
  { date: "Jun 15", fullDate: "Jun 15, 2026", barValue: 38, lineValue: 0, sales: "$9,900", bounceRate: "38.0%", topReferrer: { name: "google.com", visitors: 235, percentage: 30 } },
  { date: "Jun 16", fullDate: "Jun 16, 2026", barValue: 36, lineValue: 0, sales: "$9,300", bounceRate: "36.0%", topReferrer: { name: "twitter.com/x", visitors: 220, percentage: 29 } },
  { date: "Jun 17", fullDate: "Jun 17, 2026", barValue: 34, lineValue: 0, sales: "$8,800", bounceRate: "34.0%", topReferrer: { name: "direct", visitors: 210, percentage: 28 } },
  { date: "Jun 18", fullDate: "Jun 18, 2026", barValue: 33, lineValue: 0, sales: "$8,500", bounceRate: "33.0%", topReferrer: { name: "google.com", visitors: 200, percentage: 27 } },
  { date: "Jun 19", fullDate: "Jun 19, 2026", barValue: 32, lineValue: 0, sales: "$8,200", bounceRate: "32.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 195, percentage: 26 } },
  { date: "Jun 20", fullDate: "Jun 20, 2026", barValue: 31, lineValue: 0, sales: "$8,000", bounceRate: "31.0%", topReferrer: { name: "google.com", visitors: 190, percentage: 25 } },
  { date: "Jun 21", fullDate: "Jun 21, 2026", barValue: 30, lineValue: 0, sales: "$7,700", bounceRate: "30.0%", topReferrer: { name: "direct", visitors: 185, percentage: 24 } },
  { date: "Jun 22", fullDate: "Jun 22, 2026", barValue: 29, lineValue: 0, sales: "$7,500", bounceRate: "29.0%", topReferrer: { name: "google.com", visitors: 180, percentage: 24 } },
  { date: "Jun 23", fullDate: "Jun 23, 2026", barValue: 32, lineValue: 24, sales: "$11,200", bounceRate: "32.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 270, percentage: 33 } },
  { date: "Jun 24", fullDate: "Jun 24, 2026", barValue: 33, lineValue: 25, sales: "$11,500", bounceRate: "33.0%", topReferrer: { name: "twitter.com/x", visitors: 280, percentage: 34 } },
  { date: "Jun 25", fullDate: "Jun 25, 2026", barValue: 34, lineValue: 27, sales: "$12,300", bounceRate: "34.0%", topReferrer: { name: "producthunt.com", visitors: 300, percentage: 36 } },
  { date: "Jun 26", fullDate: "Jun 26, 2026", barValue: 36, lineValue: 35, sales: "$14,800", bounceRate: "36.0%", topReferrer: { name: "google.com", visitors: 360, percentage: 41 } },
  { date: "Jun 27", fullDate: "Jun 27, 2026", barValue: 37, lineValue: 39, sales: "$15,900", bounceRate: "37.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 390, percentage: 43 } },
  { date: "Jun 28", fullDate: "Jun 28, 2026", barValue: 38, lineValue: 40, sales: "$16,200", bounceRate: "38.0%", topReferrer: { name: "direct", visitors: 400, percentage: 44 } },
  { date: "Jun 29", fullDate: "Jun 29, 2026", barValue: 40, lineValue: 39, sales: "$15,800", bounceRate: "40.0%", topReferrer: { name: "twitter.com/x", visitors: 385, percentage: 42 } },
  { date: "Jun 30", fullDate: "Jun 30, 2026", barValue: 42, lineValue: 43, sales: "$17,100", bounceRate: "42.0%", topReferrer: { name: "google.com", visitors: 420, percentage: 45 } },
  { date: "Jul 1", fullDate: "Jul 1, 2026", barValue: 44, lineValue: 52, sales: "$19,500", bounceRate: "44.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 470, percentage: 48 } },
  { date: "Jul 2", fullDate: "Jul 2, 2026", barValue: 45, lineValue: 64, sales: "$22,400", bounceRate: "45.0%", topReferrer: { name: "twitter.com/x", visitors: 540, percentage: 52 } },
  { date: "Jul 3", fullDate: "Jul 3, 2026", barValue: 47, lineValue: 74, sales: "$25,800", bounceRate: "47.0%", topReferrer: { name: "producthunt.com", visitors: 610, percentage: 56 } },
  { date: "Jul 4", fullDate: "Jul 4, 2026", barValue: 48, lineValue: 78, sales: "$27,200", bounceRate: "48.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 650, percentage: 58 } },
  { date: "Jul 5", fullDate: "Jul 5, 2026", barValue: 49, lineValue: 73, sales: "$25,100", bounceRate: "49.0%", topReferrer: { name: "google.com", visitors: 600, percentage: 55 } },
  { date: "Jul 6", fullDate: "Jul 6, 2026", barValue: 50, lineValue: 65, sales: "$22,900", bounceRate: "50.0%", topReferrer: { name: "direct", visitors: 550, percentage: 51 } },
  { date: "Jul 7", fullDate: "Jul 7, 2026", barValue: 51, lineValue: 58, sales: "$20,600", bounceRate: "51.0%", topReferrer: { name: "twitter.com/x", visitors: 490, percentage: 48 } },
  { date: "Jul 8", fullDate: "Jul 8, 2026", barValue: 52, lineValue: 56, sales: "$19,800", bounceRate: "52.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 470, percentage: 47 } },
  { date: "Jul 9", fullDate: "Jul 9, 2026", barValue: 53, lineValue: 60, sales: "$21,200", bounceRate: "53.0%", topReferrer: { name: "google.com", visitors: 510, percentage: 49 } },
  { date: "Jul 10", fullDate: "Jul 10, 2026", barValue: 52, lineValue: 65, sales: "$23,100", bounceRate: "52.0%", topReferrer: { name: "producthunt.com", visitors: 560, percentage: 52 } },
  { date: "Jul 11", fullDate: "Jul 11, 2026", barValue: 51, lineValue: 68, sales: "$24,200", bounceRate: "51.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 580, percentage: 54 } },
  { date: "Jul 12", fullDate: "Jul 12, 2026", barValue: 50, lineValue: 64, sales: "$22,700", bounceRate: "50.0%", topReferrer: { name: "twitter.com/x", visitors: 540, percentage: 51 } },
  { date: "Jul 13", fullDate: "Jul 13, 2026", barValue: 48, lineValue: 56, sales: "$19,900", bounceRate: "48.0%", topReferrer: { name: "google.com", visitors: 480, percentage: 47 } },
  { date: "Jul 14", fullDate: "Jul 14, 2026", barValue: 46, lineValue: 45, sales: "$16,500", bounceRate: "46.0%", topReferrer: { name: "direct", visitors: 410, percentage: 43 } },
  { date: "Jul 15", fullDate: "Jul 15, 2026", barValue: 44, lineValue: 38, sales: "$14,200", bounceRate: "44.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 360, percentage: 39 } },
  { date: "Jul 16", fullDate: "Jul 16, 2026", barValue: 43, lineValue: 35, sales: "$13,400", bounceRate: "43.0%", topReferrer: { name: "twitter.com/x", visitors: 340, percentage: 38 } },
  { date: "Jul 17", fullDate: "Jul 17, 2026", barValue: 45, lineValue: 37, sales: "$14,000", bounceRate: "45.0%", topReferrer: { name: "google.com", visitors: 355, percentage: 39 } },
  { date: "Jul 18", fullDate: "Jul 18, 2026", barValue: 47, lineValue: 43, sales: "$15,600", bounceRate: "47.0%", topReferrer: { name: "producthunt.com", visitors: 390, percentage: 42 } },
  { date: "Jul 19", fullDate: "Jul 19, 2026", barValue: 48, lineValue: 47, sales: "$16,800", bounceRate: "48.0%", topReferrer: { name: "lexingtonthemes.com", visitors: 420, percentage: 44 } }
]

// X-axis display date targets
const X_AXIS_DATES = [
  "May 2", "May 8", "May 13", "May 18", "May 23", "May 29",
  "Jun 3", "Jun 8", "Jun 13", "Jun 18", "Jun 23", "Jun 28",
  "Jul 3", "Jul 8", "Jul 13", "Jul 19"
]

export interface SalesOverTimeChartProps {
  initialPinnedIndex?: number | null
  initialHoveredIndex?: number | null
}

export function SalesOverTimeChart({
  initialPinnedIndex = null,
  initialHoveredIndex = null
}: SalesOverTimeChartProps = {}) {
  const [viewMode, setViewMode] = useState<"bars" | "area">("bars")
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(initialPinnedIndex)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(initialHoveredIndex)
  const containerRef = useRef<HTMLDivElement>(null)

  const notes: Record<number, string> = {
    3: "X launch on 28.5.26"
  }

  const gradientId = useId()

  // Clicking outside removes the active pinned/hovered state and restores hover behavior
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setPinnedIndex(null)
        setHoveredIndex(null)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("touchstart", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("touchstart", handleClickOutside)
    }
  }, [])

  const totalPoints = CHART_DATA.length
  const width = 940
  const height = 180
  const topPadding = 12
  const bottomPadding = 15
  const chartHeight = height - topPadding - bottomPadding

  // Calculate coordinates
  const points = CHART_DATA.map((d, i) => {
    const x = (i / (totalPoints - 1)) * width
    const barY = topPadding + chartHeight * (1 - d.barValue / 100)
    const lineY = topPadding + chartHeight * (1 - d.lineValue / 100)
    return { ...d, x, barY, lineY }
  })

  // Build cubic spline path for the smooth curve
  const curvePath = points.reduce((acc, curr, i, arr) => {
    if (i === 0) return `M ${curr.x},${curr.lineY}`
    const prev = arr[i - 1]
    if (!prev) return acc
    const cp1x = prev.x + (curr.x - prev.x) / 2
    const cp1y = prev.lineY
    const cp2x = prev.x + (curr.x - prev.x) / 2
    const cp2y = curr.lineY
    return `${acc} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${curr.x},${curr.lineY}`
  }, "")

  const baselineY = topPadding + chartHeight
  const areaPath = `${curvePath} L ${width},${baselineY} L 0,${baselineY} Z`

  // When pinned, hover is disabled and active point is locked to pinnedIndex
  const isPinned = pinnedIndex !== null
  const activeIndex = isPinned ? pinnedIndex : hoveredIndex
  const activePoint = activeIndex !== null ? points[activeIndex] ?? null : null
  const currentNote = activeIndex !== null ? notes[activeIndex] : undefined

  // Calculate tooltip horizontal position percentage
  const pinPercent =
    activeIndex !== null ? (activeIndex / (totalPoints - 1)) * 100 : 0
  const isFarRight = pinPercent > 68

  const handleBarClick = (index: number) => {
    // Clicking activates and locks the active state (disabling hover)
    setPinnedIndex((prev) => (prev === index ? null : index))
  }

  const handleBarHover = (index: number) => {
    // Only update hover if not currently locked/pinned
    if (!isPinned) {
      setHoveredIndex(index)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-all"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="size-3.5 text-muted-subtle" />
            <span className="font-medium text-foreground">Total sales over time</span>
          </div>
          <div className="mt-0.5 text-xs text-muted-subtle">May 2 – Jul 19</div>
        </div>

        {/* View Mode Toggle & Actions */}
        <div className="flex items-center gap-2">
          {/* Bars / Area Pill Toggle */}
          <div className="flex items-center rounded-lg border border-input bg-secondary p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode("bars")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                viewMode === "bars"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Bars
            </button>
            <button
              type="button"
              onClick={() => setViewMode("area")}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
                viewMode === "area"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Area
            </button>
          </div>

          {/* Action icon button */}
          <button
            type="button"
            title="Export or inspect chart"
            className="flex size-7.5 items-center justify-center rounded-lg border border-input bg-secondary text-muted-foreground transition-colors hover:border-input-focus hover:text-foreground"
          >
            <svg
              className="size-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="relative mt-5 w-full">
        <div className="relative h-[210px] w-full">
          {/* Y-Axis Labels (Right-aligned as in reference) */}
          <div className="absolute inset-y-0 right-0 z-10 flex flex-col justify-between text-right text-[10px] font-medium text-muted-faint pointer-events-none pr-0.5">
            <span className="translate-y-1">100</span>
            <span>50</span>
            <span className="-translate-y-1">0</span>
          </div>

          {/* SVG Canvas Container */}
          <div
            className="absolute inset-y-0 left-0 right-8 bottom-5 top-0"
            onMouseLeave={() => {
              if (!isPinned) {
                setHoveredIndex(null)
              }
            }}
          >
            <svg
              className="h-full w-full overflow-visible"
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="none"
            >
              <defs>
                {/* Primary Chart Blue gradient from DESIGN.md (#509df6) */}
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#509df6" stopOpacity="0.32" />
                  <stop offset="85%" stopColor="#509df6" stopOpacity="0.04" />
                  <stop offset="100%" stopColor="#509df6" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Reference Gridlines */}
              <line
                x1="0"
                y1={topPadding}
                x2={width}
                y2={topPadding}
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray="2 4"
                className="opacity-40"
              />
              <line
                x1="0"
                y1={topPadding + chartHeight / 2}
                x2={width}
                y2={topPadding + chartHeight / 2}
                stroke="var(--border-subtle)"
                strokeWidth="1"
                strokeDasharray="2 4"
                className="opacity-40"
              />
              <line
                x1="0"
                y1={baselineY}
                x2={width}
                y2={baselineY}
                stroke="var(--border-subtle)"
                strokeWidth="1.25"
              />

              {/* Slender Needle Bars */}
              {points.map((p, i) => {
                const isActive = i === activeIndex
                return (
                  <g key={i}>
                    {/* Background bar needle */}
                    <line
                      x1={p.x}
                      y1={baselineY}
                      x2={p.x}
                      y2={isActive ? topPadding : p.barY}
                      stroke={
                        isActive
                          ? "#509df6"
                          : viewMode === "area"
                          ? "rgba(255, 255, 255, 0.12)"
                          : "rgba(255, 255, 255, 0.48)"
                      }
                      strokeWidth={isActive ? "2" : "1.5"}
                      strokeLinecap="round"
                      className="transition-colors duration-75"
                    />

                    {/* Active pin top handle marker */}
                    {isActive && (
                      <rect
                        x={p.x - 3}
                        y={topPadding - 3}
                        width="6"
                        height="6"
                        rx="1"
                        fill="#509df6"
                        className="transition-transform"
                      />
                    )}

                    {/* Transparent wide click/hover hit-box */}
                    <rect
                      x={p.x - width / totalPoints / 2}
                      y={topPadding}
                      width={width / totalPoints}
                      height={chartHeight}
                      fill="transparent"
                      className="cursor-pointer"
                      onClick={() => handleBarClick(i)}
                      onMouseEnter={() => handleBarHover(i)}
                      onMouseMove={() => handleBarHover(i)}
                    />
                  </g>
                )
              })}

              {/* Area Gradient Fill Mode */}
              {viewMode === "area" && (
                <path
                  d={areaPath}
                  fill={`url(#${gradientId})`}
                  className="transition-opacity duration-300 pointer-events-none"
                />
              )}

              {/* Smooth Spline Curve Overlay - Primary Chart Blue (#509df6) from DESIGN.md */}
              <path
                d={curvePath}
                fill="none"
                stroke="#509df6"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="pointer-events-none drop-shadow-[0_2px_8px_rgba(80,157,246,0.25)]"
              />
            </svg>

            {/* Tooltip Card (Rendered while active via hover or click) */}
            {activePoint !== null && (
              <div
                className={`absolute z-30 transition-all duration-100 select-none ${
                  isPinned ? "pointer-events-auto" : "pointer-events-none"
                }`}
                style={{
                  left: isFarRight ? "auto" : `calc(${pinPercent}% + 12px)`,
                  right: isFarRight ? `calc(${100 - pinPercent}% + 12px)` : "auto",
                  top: "4px"
                }}
              >
                <div className="w-[236px] rounded-2xl border border-neutral-200 bg-white p-3.5 text-neutral-900 shadow-2xl ring-1 ring-black/10 select-none">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                      PINNED
                    </span>
                  </div>

                  {/* Date & Primary Metric */}
                  <div className="mt-1">
                    <div className="text-sm font-bold text-neutral-950">{activePoint.fullDate}</div>
                    <div className="mt-0.5 flex items-center justify-between text-xs">
                      <span className="text-neutral-500">Bounce rate</span>
                      <span className="font-bold text-neutral-900 font-mono">
                        {activePoint.bounceRate}
                      </span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="my-2.5 h-px bg-neutral-100" />

                  {/* Top Referrer Section */}
                  <div>
                    <div className="text-[9px] font-bold tracking-wider text-neutral-400 uppercase">
                      TOP REFERRER
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 overflow-hidden pr-2">
                        <div className="flex size-4 shrink-0 items-center justify-center rounded-full bg-[#ea7800] text-[10px] font-bold text-white">
                          ↗
                        </div>
                        <span className="truncate font-semibold text-neutral-800">
                          {activePoint.topReferrer.name}
                        </span>
                      </div>
                      <span className="shrink-0 font-bold text-neutral-950 font-mono">
                        {activePoint.topReferrer.visitors}
                      </span>
                    </div>
                    <div className="mt-1 text-[10.5px] leading-tight text-neutral-500">
                      Accounted for {activePoint.topReferrer.percentage}% of visitors that day.
                    </div>
                  </div>

                  {/* Note Tag Section */}
                  {currentNote && (
                    <div className="mt-2.5 flex items-center justify-between rounded-lg bg-neutral-100/90 px-2 py-1.5 text-xs">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        <span className="size-2 shrink-0 rounded-xs bg-[#ea7800]" />
                        <span className="truncate text-[11px] font-medium text-neutral-800">
                          {currentNote}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Add a note placeholder pill */}
                  {!currentNote && (
                    <div className="mt-2.5 w-full rounded-lg bg-neutral-100 py-1.5 text-center text-xs font-medium text-neutral-700">
                      Add a note
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* X-Axis Date Intervals */}
          <div className="absolute -bottom-1 left-0 right-8 flex justify-between text-[10px] font-medium text-muted-faint pointer-events-none">
            {X_AXIS_DATES.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>

        {/* Legend Row matching reference styling */}
        <div className="mt-4 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
          {/* Bounce rate / Total sales indicator */}
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-muted-foreground" />
            <span className="text-muted-foreground">Bounce rate</span>
          </div>

          {/* Revenue curve indicator (Primary Blue) */}
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-chart-1" />
            <span className="text-muted-foreground">Revenue</span>
          </div>

          {/* Notes indicator (Orange from DESIGN.md) */}
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-xs bg-warning" />
            <span className="text-muted-subtle">Notes</span>
          </div>
        </div>
      </div>
    </div>
  )
}
