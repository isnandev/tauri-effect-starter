import {
  Calendar,
  ChevronsUpDown,
  Globe,
  Settings2
} from "@/components/icons"
import { useState } from "react"

// Mini vertical bar sparkline for KPI cards
function MiniBarSparkline({ activeIndex = 5 }: { activeIndex?: number }) {
  const heights = [35, 55, 40, 75, 45, 65, 90]
  return (
    <div className="flex h-7 items-end gap-[3px]">
      {heights.map((h, i) => (
        <div
          key={i}
          style={{ height: `${h}%` }}
          className={`w-[3px] rounded-[1px] transition-colors ${
            i === activeIndex ? "bg-input-focus" : "bg-muted"
          }`}
        />
      ))}
    </div>
  )
}

// Mini line sparkline for breakdown table
function MiniLineSparkline({
  type
}: {
  type: "green" | "red" | "flat"
}) {
  if (type === "flat") {
    return (
      <div className="flex h-4 w-8 items-center justify-end">
        <div className="h-[1.5px] w-5 bg-input-focus" />
      </div>
    )
  }

  if (type === "green") {
    return (
      <svg className="h-4 w-8 text-success" viewBox="0 0 32 16" fill="none">
        <path
          d="M1 11L6 13L12 5L18 9L24 2L31 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg className="h-4 w-8 text-destructive" viewBox="0 0 32 16" fill="none">
      <path
        d="M1 4L6 2L12 11L18 8L24 14L31 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AnalyticsDashboard() {
  const [selectedTimeframe] = useState("Last 30 days")
  const [currency] = useState("USD")

  return (
    <div className="relative min-h-full bg-background px-6 py-5 text-foreground">
      {/* Sub-header Filter Row */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Last 30 days */}
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-input bg-secondary px-3 py-1.5 text-xs font-normal text-secondary-foreground transition-colors hover:border-input-focus hover:bg-secondary-hover"
          >
            <Calendar className="size-3.5 text-muted-foreground" />
            <span>{selectedTimeframe}</span>
            <ChevronsUpDown className="size-3 text-muted-subtle" />
          </button>

          {/* Compare */}
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-input bg-secondary px-3 py-1.5 text-xs font-normal text-secondary-foreground transition-colors hover:border-input-focus hover:bg-secondary-hover"
          >
            <Calendar className="size-3.5 text-muted-foreground" />
            <span>Compare</span>
            <ChevronsUpDown className="size-3 text-muted-subtle" />
          </button>

          {/* USD */}
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-input bg-secondary px-3 py-1.5 text-xs font-normal text-secondary-foreground transition-colors hover:border-input-focus hover:bg-secondary-hover"
          >
            <div className="flex size-3.5 items-center justify-center rounded-full bg-muted-foreground text-[9px] font-bold text-background">
              $
            </div>
            <span>{currency}</span>
            <ChevronsUpDown className="size-3 text-muted-subtle" />
          </button>

          {/* All channels */}
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-input bg-secondary px-3 py-1.5 text-xs font-normal text-secondary-foreground transition-colors hover:border-input-focus hover:bg-secondary-hover"
          >
            <Globe className="size-3.5 text-muted-foreground" />
            <span>All channels</span>
            <ChevronsUpDown className="size-3 text-muted-subtle" />
          </button>
        </div>

        {/* Manage Metrics */}
        <button
          type="button"
          className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <Settings2 className="size-3.5 text-muted-foreground" />
          <span>Manage Metrics</span>
        </button>
      </div>

      {/* Row 1: 4 Key KPI Metrics Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {/* Gross Sales */}
        <div className="rounded-xl border border-border bg-card p-4 transition-all hover:border-input-focus">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="size-3.5 text-muted-subtle" />
            <span>Gross Sales</span>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold tracking-tight text-foreground">$168,920</span>
              <span className="text-xs font-normal text-success">+47%</span>
            </div>
            <MiniBarSparkline activeIndex={5} />
          </div>
        </div>

        {/* Returning customer rate */}
        <div className="rounded-xl border border-border bg-card p-4 transition-all hover:border-input-focus">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="size-3.5 text-muted-subtle" />
            <span>Returning customer rate</span>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold tracking-tight text-foreground">27%</span>
              <span className="text-xs font-normal text-destructive">-23%</span>
            </div>
            <MiniBarSparkline activeIndex={4} />
          </div>
        </div>

        {/* Order fulfilled */}
        <div className="rounded-xl border border-border bg-card p-4 transition-all hover:border-input-focus">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="size-3.5 text-muted-subtle" />
            <span>Order fulfilled</span>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold tracking-tight text-foreground">54</span>
              <span className="text-xs font-normal text-success">+47%</span>
            </div>
            <MiniBarSparkline activeIndex={6} />
          </div>
        </div>

        {/* Orders */}
        <div className="rounded-xl border border-border bg-card p-4 transition-all hover:border-input-focus">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="size-3.5 text-muted-subtle" />
            <span>Orders</span>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold tracking-tight text-foreground">62</span>
              <span className="text-xs font-normal text-destructive">-23%</span>
            </div>
            <MiniBarSparkline activeIndex={5} />
          </div>
        </div>
      </div>

      {/* Row 2: Sales Over Time & Sales Breakdown */}
      <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-12">
        {/* Total sales over time chart (8 cols) */}
        <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-4.5 lg:col-span-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Globe className="size-3.5 text-muted-subtle" />
              <span>Total sales over time</span>
            </div>
            <div className="mt-2 text-xl font-bold tracking-tight text-foreground">
              $168,920
            </div>
          </div>

          {/* SVG Line Chart */}
          <div className="mt-3 w-full">
            <div className="relative h-[210px] w-full">
              {/* Y-Axis Labels */}
              <div className="absolute inset-y-0 left-0 flex flex-col justify-between text-[10px] font-medium text-muted-faint">
                <span>20k</span>
                <span>15k</span>
                <span>10k</span>
                <span>5k</span>
                <span className="translate-y-0.5">0</span>
              </div>

              {/* Chart Canvas */}
              <div className="absolute inset-y-0 bottom-5 left-8 right-2 top-2">
                <svg
                  className="h-full w-full overflow-visible"
                  viewBox="0 0 600 160"
                  preserveAspectRatio="none"
                >
                  {/* Horizontal Grid lines */}
                  <line x1="0" y1="5" x2="600" y2="5" stroke="var(--border-subtle)" strokeWidth="1" />
                  <line x1="0" y1="42" x2="600" y2="42" stroke="var(--border-subtle)" strokeWidth="1" />
                  <line x1="0" y1="80" x2="600" y2="80" stroke="var(--border-subtle)" strokeWidth="1" />
                  <line x1="0" y1="118" x2="600" y2="118" stroke="var(--border-subtle)" strokeWidth="1" />
                  <line x1="0" y1="155" x2="600" y2="155" stroke="var(--border-subtle)" strokeWidth="1" />

                  {/* Comparison period faint dotted line */}
                  <path
                    d="M 0,118 L 30,117 L 60,115 L 90,114 L 120,112 L 150,110 L 180,109 L 210,107 L 240,108 L 270,106 L 300,107 L 330,112 L 360,115 L 390,116 L 420,118 L 450,117 L 480,118 L 510,119 L 540,118 L 570,116 L 600,120"
                    fill="none"
                    stroke="var(--chart-2)"
                    strokeWidth="1.25"
                    strokeDasharray="2 3"
                  />

                  {/* Main solid blue line curve */}
                  <path
                    d="M 0,118 L 15,116 L 25,120 L 40,114 L 52,118 L 60,95 L 68,114 L 80,108 L 95,112 L 110,102 L 125,104 L 140,94 L 155,98 L 170,95 L 185,88 L 200,90 L 215,84 L 230,85 L 245,78 L 260,70 L 275,76 L 290,88 L 305,94 L 320,118 L 330,102 L 345,95 L 360,98 L 375,102 L 390,108 L 410,115 L 430,110 L 450,118 L 470,108 L 490,120 L 510,114 L 530,118 L 550,110 L 570,112 L 600,122"
                    fill="none"
                    stroke="var(--chart-1)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* X-Axis dates */}
              <div className="absolute -bottom-1 left-8 right-2 flex justify-between text-[10px] font-medium text-muted-faint">
                <span>Jul 1</span>
                <span>Jul 7</span>
                <span>Jul 14</span>
                <span>Jul 21</span>
                <span>Jul 28</span>
              </div>
            </div>

            {/* Legend at bottom */}
            <div className="mt-3 flex items-center justify-center gap-6 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-chart-1" />
                <span className="text-muted-foreground">Jul 24, 2026</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-chart-2" />
                <span className="text-muted-subtle">Jul 23, 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Total sales breakdown (4 cols) */}
        <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-4.5 lg:col-span-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="size-3.5 text-muted-subtle" />
            <span>Total sales breakdown</span>
          </div>

          <div className="mt-2.5 flex flex-1 flex-col justify-between divide-y divide-border-subtle">
            {/* 1. Gross sales */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Gross sales
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$26,650</span>
                <MiniLineSparkline type="green" />
              </div>
            </div>

            {/* 2. Discounts */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Discounts
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$26,650</span>
                <MiniLineSparkline type="green" />
              </div>
            </div>

            {/* 3. Sales reversals */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Sales reversals
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$26,650</span>
                <MiniLineSparkline type="green" />
              </div>
            </div>

            {/* 4. Net sales */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Net sales
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$0</span>
                <MiniLineSparkline type="flat" />
              </div>
            </div>

            {/* 5. Shipping charges */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Shipping charges
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$26,650</span>
                <MiniLineSparkline type="green" />
              </div>
            </div>

            {/* 6. Return fees */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Return fees
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$0</span>
                <MiniLineSparkline type="flat" />
              </div>
            </div>

            {/* 7. Taxes */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Taxes
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$26,650</span>
                <MiniLineSparkline type="red" />
              </div>
            </div>

            {/* 8. Total sales */}
            <div className="flex items-center justify-between py-1.5 text-xs">
              <span className="font-normal text-chart-4 hover:underline cursor-pointer">
                Total sales
              </span>
              <div className="flex items-center gap-3">
                <span className="font-normal text-foreground">$0</span>
                <MiniLineSparkline type="flat" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Bottom 3 Columns */}
      <div className="relative mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        {/* Top products */}
        <div className="relative overflow-hidden rounded-xl border border-border bg-card p-4.5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="size-3.5 text-muted-subtle" />
            <span>Top products</span>
          </div>

          <div className="mt-3.5 space-y-3.5">
            {/* Product 1 */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded bg-secondary text-xs">
                    🍊
                  </span>
                  <span className="font-normal text-secondary-foreground">Vitamin C serum</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-normal text-foreground">$74,300</span>
                  <span className="text-muted-foreground">400</span>
                </div>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted">
                <div className="h-full w-[85%] rounded-full bg-chart-3" />
              </div>
            </div>

            {/* Product 2 */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded bg-secondary text-xs">
                    🧖
                  </span>
                  <span className="font-normal text-secondary-foreground">Hydrating face mask</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-normal text-foreground">$58,200</span>
                  <span className="text-muted-foreground">300</span>
                </div>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted">
                <div className="h-full w-[70%] rounded-full bg-chart-3" />
              </div>
            </div>

            {/* Product 3 */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded bg-secondary text-xs">
                    🧴
                  </span>
                  <span className="font-normal text-secondary-foreground">Retinol night cream</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-normal text-foreground">$67,500</span>
                  <span className="text-muted-foreground">210</span>
                </div>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted">
                <div className="h-full w-[60%] rounded-full bg-chart-3" />
              </div>
            </div>

            {/* Product 4 (faded as in design) */}
            <div className="opacity-70">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded bg-secondary text-xs">
                    ☀️
                  </span>
                  <span className="font-normal text-secondary-foreground">SPF 50 sunscreen</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-normal text-secondary-foreground">$61,400</span>
                  <span className="text-muted-subtle">120</span>
                </div>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted">
                <div className="h-full w-[45%] rounded-full bg-chart-3" />
              </div>
            </div>
          </div>
        </div>

        {/* Session over time */}
        <div className="relative flex flex-col justify-between rounded-xl border border-border bg-card p-4.5">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Globe className="size-3.5 text-muted-subtle" />
              <span>Session over time</span>
            </div>
            <div className="mt-2 text-xl font-bold tracking-tight text-foreground">2</div>
          </div>

          {/* Session Line Chart */}
          <div className="relative mt-3 h-[120px] w-full">
            <div className="absolute inset-y-0 left-0 flex flex-col justify-between text-[10px] font-medium text-muted-faint">
              <span>15k</span>
              <span>10k</span>
              <span>5k</span>
              <span className="translate-y-0.5">0</span>
            </div>

            <div className="absolute inset-y-0 bottom-5 left-7 right-2 top-1">
              <svg
                className="h-full w-full overflow-visible"
                viewBox="0 0 300 90"
                preserveAspectRatio="none"
              >
                <line x1="0" y1="5" x2="300" y2="5" stroke="var(--border-subtle)" strokeWidth="1" />
                <line x1="0" y1="32" x2="300" y2="32" stroke="var(--border-subtle)" strokeWidth="1" />
                <line x1="0" y1="60" x2="300" y2="60" stroke="var(--border-subtle)" strokeWidth="1" />
                <line x1="0" y1="88" x2="300" y2="88" stroke="var(--border-subtle)" strokeWidth="1" />

                {/* Main Session curve */}
                <path
                  d="M 0,72 L 20,70 L 40,55 L 60,65 L 80,50 L 100,52 L 120,40 L 140,42 L 160,25 L 180,30 L 200,48 L 220,55 L 240,65 L 260,62 L 280,70 L 300,68"
                  fill="none"
                  stroke="var(--chart-1)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="absolute -bottom-1 left-7 right-2 flex justify-between text-[10px] font-medium text-muted-faint">
              <span>12 AM</span>
              <span>8 AM</span>
              <span>4 PM</span>
            </div>
          </div>
        </div>

        {/* Average order value over time */}
        <div className="relative flex flex-col justify-between rounded-xl border border-border bg-card p-4.5">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Globe className="size-3.5 text-muted-subtle" />
              <span>Average order value over time</span>
            </div>
            <div className="mt-2 text-xl font-bold tracking-tight text-foreground">
              $168,920
            </div>
          </div>

          {/* AOV Line Chart */}
          <div className="relative mt-3 h-[120px] w-full">
            <div className="absolute inset-y-0 left-0 flex flex-col justify-between text-[10px] font-medium text-muted-faint">
              <span>15k</span>
              <span>10k</span>
              <span>5k</span>
              <span className="translate-y-0.5">0</span>
            </div>

            <div className="absolute inset-y-0 bottom-5 left-7 right-2 top-1">
              <svg
                className="h-full w-full overflow-visible"
                viewBox="0 0 300 90"
                preserveAspectRatio="none"
              >
                <line x1="0" y1="5" x2="300" y2="5" stroke="var(--border-subtle)" strokeWidth="1" />
                <line x1="0" y1="32" x2="300" y2="32" stroke="var(--border-subtle)" strokeWidth="1" />
                <line x1="0" y1="60" x2="300" y2="60" stroke="var(--border-subtle)" strokeWidth="1" />
                <line x1="0" y1="88" x2="300" y2="88" stroke="var(--border-subtle)" strokeWidth="1" />

                {/* Comparison faint line */}
                <path
                  d="M 0,70 Q 50,68 100,65 T 200,64 T 300,66"
                  fill="none"
                  stroke="var(--chart-2)"
                  strokeWidth="1.25"
                  strokeDasharray="2 2"
                />

                {/* Main AOV curve */}
                <path
                  d="M 0,72 L 20,70 L 40,55 L 60,65 L 80,50 L 100,52 L 120,40 L 140,42 L 160,25 L 180,30 L 200,48 L 220,55 L 240,65 L 260,62 L 280,70 L 300,68"
                  fill="none"
                  stroke="var(--chart-1)"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="absolute -bottom-1 left-7 right-2 flex justify-between text-[10px] font-medium text-muted-faint">
              <span>12 AM</span>
              <span>8 AM</span>
              <span>4 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
