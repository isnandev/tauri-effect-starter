import { describe, expect, it, vi } from "vitest"
import { createElement } from "react"
import { renderToString } from "react-dom/server"

import { ThemeToggle } from "@/features/theme/theme-toggle"
import { TitleBar } from "@/features/window/title-bar"

describe("ThemeToggle", () => {
  it("renders dark theme switch with aria-checked=true and light theme prompt", () => {
    const onToggle = vi.fn()
    const html = renderToString(
      createElement(ThemeToggle, { theme: "dark", onToggle })
    )

    expect(html).toContain('role="switch"')
    expect(html).toContain('aria-checked="true"')
    expect(html).toContain('aria-label="Switch to light theme"')
  })

  it("renders light theme switch with aria-checked=false and dark theme prompt", () => {
    const onToggle = vi.fn()
    const html = renderToString(
      createElement(ThemeToggle, { theme: "light", onToggle })
    )

    expect(html).toContain('role="switch"')
    expect(html).toContain('aria-checked="false"')
    expect(html).toContain('aria-label="Switch to dark theme"')
  })

  it("renders disabled state when disabled is true", () => {
    const onToggle = vi.fn()
    const html = renderToString(
      createElement(ThemeToggle, { theme: "dark", onToggle, disabled: true })
    )

    expect(html).toContain("disabled")
  })
})

describe("TitleBar with ThemeToggle", () => {
  it("renders navbar header containing the theme toggle switch instead of accounts button", () => {
    const onToggleTheme = vi.fn()
    const html = renderToString(
      createElement(TitleBar, {
        title: "Analytics",
        theme: "dark",
        onToggleTheme
      })
    )

    expect(html).toContain("Analytics")
    expect(html).toContain('role="switch"')
    expect(html).toContain('aria-label="Switch to light theme"')
    expect(html).not.toContain("Accounts")
  })
})
