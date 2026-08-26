import {
  SIDEBAR_BACKGROUND_OPACITY_MAX,
  SIDEBAR_BACKGROUND_OPACITY_MIN,
  UpdateDesktopSettings,
  type ThemePreference
} from "@starter/contracts"
import {
  Accessibility,
  Check,
  Monitor,
  Moon,
  PanelLeft,
  PanelLeftClose,
  RotateCcw,
  Settings2,
  Sun
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import {
  CenterMorphModal,
  CenterMorphModalContent
} from "@/components/motion/center-morph-modal"
import { Switch } from "@/components/motion/switch"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Theme } from "@/features/theme/use-theme"
import type { AppSettings } from "./use-app-settings"

const THEME_OPTIONS: readonly {
  value: ThemePreference
  label: string
  icon: LucideIcon
}[] = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon }
]

function SettingRow({
  icon: Icon,
  title,
  description,
  children,
  separated = false
}: {
  readonly icon: LucideIcon
  readonly title: string
  readonly description: string
  readonly children: ReactNode
  readonly separated?: boolean
}) {
  return (
    <div
      className={`flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between ${
        separated ? "border-t" : ""
      }`}
    >
      <div className="flex min-w-0 gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-xs border bg-surface-muted text-muted-foreground">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="text-h3">{title}</h3>
          <p className="mt-1 max-w-[420px] text-body-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
      <div className="shrink-0 sm:pl-6">{children}</div>
    </div>
  )
}

export function SettingsModal({
  open,
  onOpenChange,
  resolvedTheme,
  themePreference,
  settings,
  saveError,
  onThemePreferenceChange,
  onSettingChange,
  onReset
}: {
  readonly open: boolean
  readonly onOpenChange: (open: boolean) => void
  readonly resolvedTheme: Theme
  readonly themePreference: ThemePreference
  readonly settings: AppSettings
  readonly saveError: string | null
  readonly onThemePreferenceChange: (preference: ThemePreference) => void
  readonly onSettingChange: (patch: UpdateDesktopSettings) => void
  readonly onReset: () => void
}) {
  return (
    <CenterMorphModal open={open} onOpenChange={onOpenChange}>
      <CenterMorphModalContent
        ariaLabel="Settings"
        ariaDescribedBy="settings-modal-description"
        className="max-w-[620px]"
      >
        <div className="flex flex-col gap-1 border-b px-6 pb-4 pt-6">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md border bg-surface">
              <Settings2 className="size-4.5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-h2">Settings</h2>
              <p
                id="settings-modal-description"
                className="text-body-sm text-muted-foreground"
              >
                Tune the desktop shell. Changes save automatically to Bun SQLite.
              </p>
            </div>
          </div>

          {saveError !== null ? (
            <p
              role="alert"
              className="mt-3 rounded-sm border border-destructive/30 bg-destructive/8 px-3 py-2 text-body-sm text-destructive"
            >
              {saveError}
            </p>
          ) : null}
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-5">
          <section aria-labelledby="modal-appearance-title">
            <h3 id="modal-appearance-title" className="text-label text-muted-foreground">
              Appearance
            </h3>
            <Card className="mt-2 gap-0 overflow-hidden p-0">
              <SettingRow
                icon={Monitor}
                title="Theme"
                description={`System follows OS and resolves to ${resolvedTheme}.`}
              >
                <div
                  className="flex flex-wrap gap-1.5"
                  role="group"
                  aria-label="Theme preference"
                >
                  {THEME_OPTIONS.map((option) => {
                    const Icon = option.icon
                    const selected = option.value === themePreference

                    return (
                      <Button
                        key={option.value}
                        type="button"
                        variant="choice"
                        size="sm"
                        aria-pressed={selected}
                        onClick={() => onThemePreferenceChange(option.value)}
                      >
                        {selected ? (
                          <Check className="text-lime" aria-hidden="true" />
                        ) : (
                          <Icon aria-hidden="true" />
                        )}
                        {option.label}
                      </Button>
                    )
                  })}
                </div>
              </SettingRow>

              <SettingRow
                icon={PanelLeft}
                title="Sidebar background"
                description="Set the translucent sidebar tint from 40% to 80%."
                separated
              >
                <div className="flex min-w-[190px] items-center gap-3">
                  <input
                    id="sidebar-background-opacity"
                    type="range"
                    min={SIDEBAR_BACKGROUND_OPACITY_MIN}
                    max={SIDEBAR_BACKGROUND_OPACITY_MAX}
                    step={1}
                    value={settings.sidebarBackgroundOpacity}
                    aria-label="Sidebar background opacity"
                    aria-valuetext={`${settings.sidebarBackgroundOpacity}% opacity`}
                    onChange={(event) =>
                      onSettingChange(
                        new UpdateDesktopSettings({
                          sidebarBackgroundOpacity: Number(
                            event.currentTarget.value
                          )
                        })
                      )
                    }
                    className="h-8 min-w-0 flex-1 cursor-pointer accent-primary"
                  />
                  <output
                    htmlFor="sidebar-background-opacity"
                    className="numeric w-10 text-right text-label"
                  >
                    {settings.sidebarBackgroundOpacity}%
                  </output>
                </div>
              </SettingRow>
            </Card>
          </section>

          <section aria-labelledby="modal-behavior-title">
            <h3 id="modal-behavior-title" className="text-label text-muted-foreground">
              App behavior
            </h3>
            <Card className="mt-2 gap-0 overflow-hidden p-0">
              <SettingRow
                icon={PanelLeftClose}
                title="Auto-collapse sidebar"
                description="Switch to compact rail when window is narrower than 900px."
              >
                <Switch
                  checked={settings.autoCollapseSidebar}
                  ariaLabel="Auto-collapse sidebar"
                  onCheckedChange={(checked) =>
                    onSettingChange(
                      new UpdateDesktopSettings({ autoCollapseSidebar: checked })
                    )
                  }
                />
              </SettingRow>

              <SettingRow
                icon={Accessibility}
                title="Reduce motion"
                description="Disable smooth scrolling and shorten interface transitions."
                separated
              >
                <Switch
                  checked={settings.reduceMotion}
                  ariaLabel="Reduce motion"
                  onCheckedChange={(checked) =>
                    onSettingChange(
                      new UpdateDesktopSettings({ reduceMotion: checked })
                    )
                  }
                />
              </SettingRow>
            </Card>
          </section>
        </div>

        <div className="flex shrink-0 items-center justify-between border-t bg-surface-muted px-6 py-4">
          <Button type="button" variant="outline" size="sm" onClick={onReset}>
            <RotateCcw aria-hidden="true" />
            Restore defaults
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            Done
          </Button>
        </div>
      </CenterMorphModalContent>
    </CenterMorphModal>
  )
}
