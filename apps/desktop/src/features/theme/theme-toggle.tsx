import { Moon, Sun } from "@/components/icons"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"
import type { Theme } from "./use-theme"

export interface ThemeToggleProps {
  readonly theme: Theme
  readonly onToggle: () => void
  readonly disabled?: boolean | undefined
  readonly className?: string | undefined
}

/**
 * Toggle-style theme switcher button with spring physics micro-interactions
 * and full accessibility support.
 */
export function ThemeToggle({
  theme,
  onToggle,
  disabled = false,
  className
}: ThemeToggleProps) {
  const isDark = theme === "dark"
  const reduce = useReducedMotion() ?? false

  return (
    <button
      type="button"
      role="switch"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-checked={isDark}
      disabled={disabled}
      onClick={onToggle}
      className={cn(
        "relative flex h-[30px] w-[56px] shrink-0 cursor-pointer items-center justify-between rounded-full border border-input bg-secondary p-1 text-muted-foreground transition-colors",
        "hover:border-input-focus hover:bg-secondary-hover",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      <span className="sr-only">
        {isDark
          ? "Dark theme active. Click to switch to light theme."
          : "Light theme active. Click to switch to dark theme."}
      </span>

      {/* Sun icon background indicator on left */}
      <span className="flex size-5 items-center justify-center">
        <Sun
          className={cn(
            "size-3.5 transition-colors duration-200",
            !isDark ? "text-amber-500" : "text-muted-faint"
          )}
          aria-hidden="true"
        />
      </span>

      {/* Moon icon background indicator on right */}
      <span className="flex size-5 items-center justify-center">
        <Moon
          className={cn(
            "size-3.5 transition-colors duration-200",
            isDark ? "text-sky-400" : "text-muted-faint"
          )}
          aria-hidden="true"
        />
      </span>

      {/* Sliding thumb indicator */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1 top-1 flex size-5 items-center justify-center rounded-full border border-border/80 bg-surface shadow-xs text-foreground"
        animate={{ x: isDark ? 28 : 0 }}
        transition={
          reduce
            ? { duration: 0 }
            : {
                type: "spring",
                stiffness: 500,
                damping: 32,
                mass: 0.8
              }
        }
      >
        {isDark ? (
          <Moon className="size-3 text-sky-400" />
        ) : (
          <Sun className="size-3 text-amber-500" />
        )}
      </motion.div>
    </button>
  )
}
