import { X } from "@/components/icons"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  cloneElement,
  createContext,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState
} from "react"
import { createPortal } from "react-dom"

import { EASE_OUT, SPRING_PANEL } from "@/lib/ease"
import { PresenceGate } from "@/lib/presence-gate"
import { cn } from "@/lib/utils"

type MotionModalContextValue = {
  readonly open: boolean
  readonly setOpen: (open: boolean) => void
  readonly triggerId: string
  readonly contentId: string
  readonly titleId: string
  readonly descriptionId: string
}

const MotionModalContext = createContext<MotionModalContextValue | null>(null)

function useMotionModalContext(component: string) {
  const context = useContext(MotionModalContext)
  if (!context) {
    throw new Error(`${component} must be used within <MotionModal>`)
  }
  return context
}

export interface MotionModalProps {
  readonly children: ReactNode
  /** Controlled open state. */
  readonly open?: boolean | undefined
  /** Initial state when used uncontrolled. */
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
}

/**
 * A modal with spring-driven scale & fade entrance and exit transitions.
 * Supports controlled and uncontrolled state through composable primitives.
 */
export function MotionModal({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange
}: MotionModalProps) {
  const id = useId()
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const controlled = controlledOpen !== undefined
  const open = controlled ? controlledOpen : internalOpen

  const setOpen = useCallback(
    (next: boolean) => {
      if (!controlled) setInternalOpen(next)
      onOpenChange?.(next)
    },
    [controlled, onOpenChange]
  )

  const value = useMemo<MotionModalContextValue>(
    () => ({
      open,
      setOpen,
      triggerId: `${id}-trigger`,
      contentId: `${id}-content`,
      titleId: `${id}-title`,
      descriptionId: `${id}-description`
    }),
    [id, open, setOpen]
  )

  return (
    <MotionModalContext.Provider value={value}>
      {children}
    </MotionModalContext.Provider>
  )
}

export interface MotionModalTriggerProps {
  readonly children: ReactElement
}

/** Wraps one interactive element and opens or closes the modal. */
export function MotionModalTrigger({ children }: MotionModalTriggerProps) {
  const context = useMotionModalContext("MotionModalTrigger")
  if (!isValidElement(children)) return children

  const child = children as ReactElement<Record<string, unknown>>
  const childOnClick = child.props.onClick as
    | ((event: React.MouseEvent<HTMLElement>) => void)
    | undefined

  return cloneElement(child, {
    id: context.triggerId,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      childOnClick?.(event)
      if (!event.defaultPrevented) context.setOpen(!context.open)
    },
    "aria-haspopup": "dialog",
    "aria-expanded": context.open,
    "aria-controls": context.open ? context.contentId : undefined
  })
}

export interface MotionModalCloseProps {
  readonly children: ReactElement
}

/** Wraps one interactive element and closes the modal. */
export function MotionModalClose({ children }: MotionModalCloseProps) {
  const context = useMotionModalContext("MotionModalClose")
  if (!isValidElement(children)) return children

  const child = children as ReactElement<Record<string, unknown>>
  const childOnClick = child.props.onClick as
    | ((event: React.MouseEvent<HTMLElement>) => void)
    | undefined

  return cloneElement(child, {
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      childOnClick?.(event)
      if (!event.defaultPrevented) context.setOpen(false)
    }
  })
}

export interface MotionModalContentProps {
  readonly children: ReactNode
  /** Accessible name announced by screen readers. */
  readonly ariaLabel?: string | undefined
  /** Optional id of descriptive content inside the modal. */
  readonly ariaDescribedBy?: string | undefined
  /** Close on Escape or backdrop press. Default true. */
  readonly dismissible?: boolean | undefined
  /** Render the close control inside the panel's top-right corner. Default true. */
  readonly showCloseButton?: boolean | undefined
  readonly closeButtonLabel?: string | undefined
  readonly className?: string | undefined
  readonly backdropClassName?: string | undefined
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])'
].join(",")

function getFocusableElements(root: HTMLElement | null): HTMLElement[] {
  if (!root) return []
  return Array.from(
    root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  ).filter((element) => element.tabIndex >= 0)
}

export function MotionModalContent({
  children,
  ariaLabel,
  ariaDescribedBy,
  dismissible = true,
  showCloseButton = true,
  closeButtonLabel = "Close dialog",
  className,
  backdropClassName
}: MotionModalContentProps) {
  const context = useMotionModalContext("MotionModalContent")
  const reduce = useReducedMotion() ?? false
  const [mounted, setMounted] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const previousActiveElementRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!context.open) return

    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusFrame = requestAnimationFrame(() => {
      const [firstFocusable] = getFocusableElements(panelRef.current)
      ;(firstFocusable ?? panelRef.current)?.focus()
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && dismissible) {
        event.preventDefault()
        context.setOpen(false)
        return
      }

      if (event.key !== "Tab") return
      const focusable = getFocusableElements(panelRef.current)
      if (focusable.length === 0) {
        event.preventDefault()
        panelRef.current?.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (first !== undefined && last !== undefined) {
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      cancelAnimationFrame(focusFrame)
      window.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow

      const restoreTarget =
        document.getElementById(context.triggerId) ??
        previousActiveElementRef.current
      restoreTarget?.focus()
    }
  }, [context, dismissible])

  if (!mounted) return null

  return createPortal(
    <AnimatePresence>
      {context.open ? (
        <PresenceGate>
          {({ isPresent, gate }) => (
            <>
              {/* Backdrop */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                {...gate}
                transition={{
                  duration: reduce ? 0.05 : 0.22,
                  ease: EASE_OUT
                }}
                onClick={() => {
                  if (dismissible) context.setOpen(false)
                }}
                className={cn(
                  "pointer-events-auto fixed inset-0 z-50 bg-black/40 backdrop-blur-xs",
                  backdropClassName
                )}
              />

              {/* Centered Scroll Viewport */}
              <div
                inert={!isPresent}
                className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6"
              >
                <motion.div
                  ref={panelRef}
                  id={context.contentId}
                  role="dialog"
                  aria-modal="true"
                  aria-label={ariaLabel}
                  aria-describedby={ariaDescribedBy}
                  tabIndex={-1}
                  initial={
                    reduce
                      ? { opacity: 0, scale: 0.98 }
                      : { opacity: 0, scale: 0.94, y: 10 }
                  }
                  animate={
                    reduce
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  exit={
                    reduce
                      ? { opacity: 0, scale: 0.98, transition: { duration: 0.08 } }
                      : {
                          opacity: 0,
                          scale: 0.96,
                          y: 8,
                          transition: { duration: 0.16, ease: EASE_OUT }
                        }
                  }
                  {...gate}
                  transition={
                    reduce
                      ? { duration: 0.1, ease: EASE_OUT }
                      : SPRING_PANEL
                  }
                  className={cn(
                    "pointer-events-auto relative flex max-h-[calc(100vh-3rem)] w-full max-w-[620px] flex-col overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-[0_16px_40px_rgba(0,0,0,0.18)] outline-none",
                    className
                  )}
                >
                  {children}

                  {showCloseButton ? (
                    <motion.button
                      type="button"
                      aria-label={closeButtonLabel}
                      onClick={() => context.setOpen(false)}
                      initial={
                        reduce ? { opacity: 0 } : { opacity: 0, scale: 0.85 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{
                        opacity: 0,
                        scale: reduce ? 1 : 0.9,
                        transition: { duration: 0.1, ease: EASE_OUT }
                      }}
                      transition={{
                        delay: reduce ? 0 : 0.08,
                        duration: reduce ? 0.08 : 0.16,
                        ease: EASE_OUT
                      }}
                      className="absolute right-4 top-4 z-10 inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </motion.button>
                  ) : null}
                </motion.div>
              </div>
            </>
          )}
        </PresenceGate>
      ) : null}
    </AnimatePresence>,
    document.body
  )
}
