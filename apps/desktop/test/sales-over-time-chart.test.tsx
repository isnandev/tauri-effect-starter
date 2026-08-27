import { describe, expect, it } from "vitest"
import { renderToString } from "react-dom/server"
import { SalesOverTimeChart } from "@/features/analytics/sales-over-time-chart"

describe("SalesOverTimeChart", () => {
  it("renders chart title, subtitle, and mode toggles without active state by default", () => {
    const html = renderToString(<SalesOverTimeChart />)
    expect(html).toContain("Total sales over time")
    expect(html).toContain("May 2 – Jul 19")
    expect(html).toContain("Bars")
    expect(html).toContain("Area")
    // By default, no PINNED tooltip popover is present
    expect(html).not.toContain("PINNED")
  })

  it("renders tooltip popover card when an active pinned index is set", () => {
    const html = renderToString(<SalesOverTimeChart initialPinnedIndex={3} />)
    expect(html).toContain("PINNED")
    expect(html).toContain("May 5, 2026")
    expect(html).toContain("36.0%")
    expect(html).toContain("TOP REFERRER")
    expect(html).toContain("lexingtonthemes.com")
    expect(html).toContain("312")
    expect(html).toContain("X launch on 28.5.26")
  })

  it("renders tooltip popover card when hovering a specific index", () => {
    const html = renderToString(<SalesOverTimeChart initialHoveredIndex={3} />)
    expect(html).toContain("PINNED")
    expect(html).toContain("May 5, 2026")
  })

  it("renders legend with DESIGN.md color classes and tokens", () => {
    const html = renderToString(<SalesOverTimeChart />)
    expect(html).toContain("Bounce rate")
    expect(html).toContain("Revenue")
    expect(html).toContain("Notes")
    expect(html).toContain("bg-chart-1")
    expect(html).toContain("bg-warning")
  })
})
