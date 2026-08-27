import {
  Copy,
  Minus,
  RefreshCw,
  Square,
  X
} from "@/components/icons"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { useWindowControls } from "./use-window-controls"

const controlButton =
  "flex h-full w-9 items-center justify-center text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none"

/**
 * Top Navbar matching the exact Ace Studio design using shadcn semantic theme tokens.
 */
export function TitleBar({
  title = "Analytics",
  children
}: {
  title?: string
  children?: ReactNode
}) {
  const { isTauri, isMaximized, minimize, toggleMaximize, close } =
    useWindowControls()

  return (
    <header
      data-tauri-drag-region
      className="relative z-30 flex h-[52px] shrink-0 items-center justify-between bg-background px-6 select-none"
    >
      {/* Left: Page Title & Icon */}
      <div data-tauri-drag-region className="flex items-center gap-2.5">
        <div className="flex size-5 items-center justify-center text-foreground">
          <svg className="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3v18h18" />
            <path d="M18 9l-5 5-4-4-6 6" />
          </svg>
        </div>
        <h1 className="text-sm font-semibold tracking-tight text-foreground">{title}</h1>
      </div>

      {/* Right: Actions and Controls */}
      <div className="flex items-center gap-2.5">
        {/* Accounts button */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-lg border border-input bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-input-focus hover:bg-secondary-hover"
        >
          <div className="flex items-center gap-0.5">
            <span className="size-1.5 rounded-full bg-sky-400" />
            <span className="size-1.5 rounded-full bg-purple-400" />
            <span className="size-1.5 rounded-full bg-yellow-400" />
            <span className="size-1.5 rounded-full bg-orange-400" />
          </div>
          <span>Accounts</span>
        </button>

        {/* Refresh button */}
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-lg border border-input bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-input-focus hover:bg-secondary-hover"
        >
          <RefreshCw className="size-3.5 text-muted-foreground" />
          <span>Refresh</span>
        </button>

        {/* Save as report button */}
        <button
          type="button"
          className="rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover shadow-sm"
        >
          Save as report
        </button>

        {children !== undefined && (
          <div className="flex items-center gap-1 pl-1">
            {children}
          </div>
        )}

        {/* Frameless window controls */}
        {isTauri && (
          <div className="ml-1.5 flex h-7 items-stretch border-l border-border pl-2">
            <button
              type="button"
              className={controlButton}
              onClick={minimize}
              aria-label="Minimize window"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              className={controlButton}
              onClick={toggleMaximize}
              aria-label={isMaximized ? "Restore window" : "Maximize window"}
            >
              {isMaximized ? (
                <Copy className="size-3.5" aria-hidden="true" />
              ) : (
                <Square className="size-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              className={cn(
                controlButton,
                "hover:bg-destructive hover:text-destructive-foreground"
              )}
              onClick={close}
              aria-label="Close window"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
