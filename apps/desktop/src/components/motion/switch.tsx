import { animate, motion, MotionConfig, useReducedMotion } from "motion/react"
import { useEffect, useId, useRef, useState } from "react"

import { cn } from "@/lib/utils"

// Heavy, deliberate thumb — high mass keeps the travel weighty without wobble.
const THUMB_SPRING = {
  type: "spring",
  stiffness: 800,
  damping: 80,
  mass: 4
} as const

export interface SwitchProps {
  readonly checked: boolean
  readonly onCheckedChange: (checked: boolean) => void
  readonly disabled?: boolean | undefined
  readonly label?: string | undefined
  readonly ariaLabel?: string | undefined
  readonly id?: string | undefined
  readonly className?: string | undefined
}

export function Switch({
  checked,
  onCheckedChange,
  disabled = false,
  label,
  ariaLabel,
  id: customId,
  className
}: SwitchProps) {
  const generatedId = useId()
  const id = customId ?? generatedId
  const thumbRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion() ?? false
  const [isPressed, setIsPressed] = useState(false)
  const [isPointer, setIsPointer] = useState(false)

  // Disabled shake feedback when pressed.
  useEffect(() => {
    if (!thumbRef.current || reduce) return
    if (disabled && isPressed) {
      void animate(
        thumbRef.current,
        { x: [0, -2, 2, -1, 0] },
        { delay: 0.2, duration: 0.6 }
      )
    }
  }, [disabled, isPressed, reduce])

  const squish = !disabled && isPointer && isPressed && !reduce

  return (
    <MotionConfig transition={reduce ? { duration: 0 } : THUMB_SPRING}>
      <span className={cn("inline-flex items-center gap-3", className)}>
        <motion.button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={ariaLabel ?? label}
          disabled={disabled}
          onClick={() => {
            if (!disabled) onCheckedChange(!checked)
          }}
          onPointerDown={(event) => {
            setIsPressed(true)
            setIsPointer(event.type.startsWith("pointer"))
          }}
          onPointerUp={() => setIsPressed(false)}
          onPointerLeave={() => setIsPressed(false)}
          initial={false}
          data-state={checked ? "checked" : "unchecked"}
          className={cn(
            "group peer inline-flex h-[26px] w-[46px] shrink-0 cursor-pointer items-center rounded-full border border-border p-0.5 outline-none transition-colors duration-200",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "disabled:cursor-not-allowed disabled:opacity-50",
            checked
              ? "justify-end bg-primary border-primary"
              : "justify-start bg-surface-muted"
          )}
        >
          <motion.div
            ref={thumbRef}
            layout
            animate={{ scale: squish ? 0.92 : 1 }}
            className={cn(
              "pointer-events-none block size-5 rounded-full shadow-xs transition-colors",
              checked ? "bg-primary-foreground" : "bg-muted-foreground/80"
            )}
          >
            <div
              className={cn(
                "size-5",
                squish && (checked ? "ml-0.5" : "mr-0.5")
              )}
            />
          </motion.div>
        </motion.button>
        {label ? (
          <label htmlFor={id} className="cursor-pointer text-body-sm text-foreground">
            {label}
          </label>
        ) : null}
      </span>
    </MotionConfig>
  )
}
