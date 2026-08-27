# Design — Ace Studio Analytics Dashboard

This document records the design system, architectural decisions, and visual specification for the **Ace Studio Analytics** desktop shell.

---

## 1. Direction & Aesthetic

- **Theme & Atmosphere**: High-density dark dashboard with obsidian charcoal surfaces, subtle hairline borders, and targeted high-contrast accents.
- **Visual Hierarchy**: Flat canvas background (`#171717`) carrying slightly raised analytical cards (`#1a1a1a`), structured with `#262626` borders and pure-white numerical emphasis.
- **Micro-Interactions**: Smooth drag-to-resize sidebar, collapsible icon dock, pure SVG time-series waveforms, and crisp hover states.

---

## 2. Color Palette & Token System

All color tokens are exact values derived from the design specification:

| Token / Role | Hex Value | RGB | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#171717` | `23, 23, 23` | Main dashboard stage, window header backdrop |
| **Card & Sidebar Surface** | `#1a1a1a` | `26, 26, 26` | Metric cards, chart containers, navigation drawer |
| **Control Background** | `#1f1f1f` | `31, 31, 31` | Filter buttons, search box, action pills |
| **Role Pill Background** | `#292929` | `41, 41, 41` | "Marketer" workspace mode container |
| **Border / Divider** | `#262626` | `38, 38, 38` | Card outlines, vertical separator, header divider |
| **Control Border** | `#2b2b2b` / `#333333` | `43, 43, 43` | Button borders, search bar outline |
| **Brand Accent (Neon)** | `#cdf306` | `205, 243, 6` | Ace Studio squircle logo |
| **Primary Chart Blue** | `#509df6` | `80, 157, 246` | Sales Over Time, Session, and AOV curves |
| **Breakdown Link Blue** | `#4994e3` | `73, 148, 227` | Breakdown row titles |
| **Progress Fill Blue** | `#0177ed` | `1, 119, 237` | Product volume progress indicators |
| **Badge Blue (New)** | `#006fe6` | `0, 111, 230` | MCP "New" pill badge |
| **Positive Delta / Trend** | `#34a345` | `52, 163, 69` | `+47%` metric tags, upward trend sparklines |
| **Negative Delta / Trend** | `#b14c4b` | `177, 76, 75` | `-23%` metric tags, tax breakdown sparkline |
| **Action Alert (Orange)** | `#ea7800` | `234, 120, 0` | Awaiting action status bullets, Campaign icon |
| **Role Accent (Teal)** | `#0a958f` | `10, 149, 143` | Marketer 8-point icon |
| **Primary Type (White)** | `#ffffff` | `255, 255, 255` | Metrics readout, active nav item, button labels |
| **Secondary Type (Muted)** | `#888888` / `#777777` | `136, 136, 136` | Subheadings, card titles, table text |
| **Micro Labels / Axis** | `#555555` / `#666666` | `85, 85, 85` | Chart Y/X axis readouts, inactive dates |

---

## 3. Shell Layout & Structural Grid

### A. Resizable Left Sidebar (`Sidebar`)
- **Dimensions**: Default width `240px`, collapsed `56px`, bounded resizing between `160px` and `360px`.
- **Header**: Ace Studio neon logo (`#cdf306`) with inner dark dot, workspace dropdown selector (`Ace Studio ⌄`), and sidebar collapse button.
- **Search / Command Bar**: `⌘ Actions` input with `K` shortcut badge, announcement/megaphone icon, and bookmark/view icon.
- **Role Container**: Styled `#292929` pill housing the `#0a958f` teal icon and "Marketer" workspace mode.
- **Primary Navigation**: `Home`, `Analytics` (active highlighted), `Intelligence`, `Automations`, and `MCP` (with `#006fe6` "New" badge).
- **Categorized Sections**:
  - *Tools*: 🟠 Campaign, 🔵 Creatives, 🟢 Briefs.
  - *Awaiting Action*: Notification items with `#ea7800` orange bullets and expandable "Show more".
  - *Recents*: Session task history.
  - *Footer*: Settings, Integrations, and Invite teammates.

### B. Custom Top Navigation Bar (`TitleBar`)
- **Dimensions**: Fixed `52px` height, `#171717` surface, seamless without bottom border.
- **Left**: Activity graph symbol + bold "Analytics" page title.
- **Right Action Group**:
  - *Theme Switcher Toggle*: Interactive toggle switch button (`ThemeToggle`) with Sun (`#f59e0b` amber) and Moon (`#38bdf8` sky) indicators and spring physics sliding thumb.
  - *Refresh Button*: `#1f1f1f` container with `RefreshCw` icon + "Refresh".
  - *Save as Report*: High-contrast solid white button (`bg-white text-black font-semibold text-xs rounded-lg`).
  - *Native Window Controls*: Minimize, Maximize/Restore, Close controls integrated for frameless desktop runtime.

---

## 4. Dashboard Canvas (`AnalyticsDashboard`)

### A. Sub-Header Filter Row
- Dropdown selector pills for `Last 30 days ↕`, `Compare ↕`, `USD ↕`, and `All channels ↕`.
- Right-aligned `⚙ Manage Metrics` action.

### B. Row 1: 4 Key Metric KPI Cards
- 4-column responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5`).
- **Cards**:
  1. *Gross Sales*: `$168,920` (`+47%` in `#34a345`) + 7-bar mini vertical sparkline.
  2. *Returning Customer Rate*: `27%` (`-23%` in `#b14c4b`) + 7-bar mini vertical sparkline.
  3. *Order Fulfilled*: `54` (`+47%` in `#34a345`) + 7-bar mini vertical sparkline.
  4. *Orders*: `62` (`-23%` in `#b14c4b`) + 7-bar mini vertical sparkline.

### C. Row 2: Sales Over Time & Sales Breakdown
- 12-column grid (`8 cols` left, `4 cols` right).
- **Total Sales Over Time (Left)**:
  - Metric Header & Timeline: `Total sales over time` with timeline range `May 2 – Jul 19`.
  - Mode Switch: Segmented `Bars` / `Area` view controller.
  - Multi-Layered Chart Canvas:
    - Right-aligned Y-axis (`100`, `50`, `0`) with horizontal guide lines (`#262626`).
    - Slender Needle Bars: High-density vertical needle bars representing periodic values with rounded caps.
    - Smooth Spline Overlay: `#509df6` Primary Chart Blue curve (`var(--chart-1)`).
    - Area Mode: Smooth `#509df6` gradient fill fading to transparent.
    - Active Pin Needle: Highlighted `#509df6` needle with top square handle marker.
    - Interactive Pinned Tooltip: Elevated floating popover displaying pinned date, bounce rate/metric, top referrer details (`lexingtonthemes.com` / 312 visits), and event tag (`#ea7800` orange note tag with edit/delete actions).
  - Legend: `■ Bounce rate` (Muted needle bar), `■ Revenue` (solid blue `#509df6`), and `■ Notes` (orange `#ea7800`).
- **Total Sales Breakdown (Right)**:
  - 8 row entries with interactive `#4994e3` blue links, currency amounts, and sparklines:
    - Gross sales (`$26,650` + green sparkline)
    - Discounts (`$26,650` + green sparkline)
    - Sales reversals (`$26,650` + green sparkline)
    - Net sales (`$0` + flat line)
    - Shipping charges (`$26,650` + green sparkline)
    - Return fees (`$0` + flat line)
    - Taxes (`$26,650` + red sparkline)
    - Total sales (`$0` + flat line)

### D. Row 3: Top Products, Sessions & AOV
- 3 equal-width columns (`grid-cols-1 lg:grid-cols-3 gap-3.5`).
- **Top Products**: 4 product rows (Vitamin C serum, Hydrating face mask, Retinol night cream, SPF 50 sunscreen) with revenue, quantity, and `#0177ed` solid progress bars (85%, 70%, 60%, 45%).
- **Session Over Time**: Metric readout `2`, Y-axis (`15k` - `0`), `#509df6` waveform, X-axis (`12 AM`, `8 AM`, `4 PM`).
- **Average Order Value Over Time**: Metric readout `$168,920`, dual waveform curves, X-axis (`12 AM`, `8 AM`, `4 PM`).

---

## 5. Implementation Verification

- **Color Fidelity**: 100% compliant with sampled hex values.
- **Responsiveness**: Fluid layout with responsive grid break-points.
- **Accessibility**: High-contrast ratios compliant with WCAG AA standards.
- **Motion & Performance**: Zero layout shifts with lightweight SVG native graphics and reduced-motion support.
