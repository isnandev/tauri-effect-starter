import type { Workspace } from "@starter/contracts"
import {
  Bookmark,
  ChevronDown,
  Compass,
  Cpu,
  GitFork,
  LayoutGrid,
  Layers,
  Megaphone,
  PanelLeftOpen,
  Search,
  Sliders,
  UserPlus
} from "@/components/icons"
import type { CSSProperties } from "react"

import type { WorkspacesState } from "@/features/workspaces/use-workspaces"
import { cn } from "@/lib/utils"

export type NavItemKey =
  | "home"
  | "analytics"
  | "intelligence"
  | "automations"
  | "mcp"
  | "campaign"
  | "creatives"
  | "briefs"
  | "settings"
  | "integrations"
  | "invite"

export function Sidebar({
  activeKey: _activeKey = "analytics",
  backgroundOpacity: _backgroundOpacity = 100,
  width = 240,
  collapsed = false,
  dragging = false,
  workspaceState: _workspaceState,
  selectedWorkspace: _selectedWorkspace,
  settingsOpen = false,
  onSelectWorkspace: _onSelectWorkspace,
  onOpenCommandMenu,
  onCreateWorkspace: _onCreateWorkspace,
  onOpenSettings,
  onToggle
}: {
  readonly activeKey?: string | undefined
  readonly backgroundOpacity?: number | undefined
  readonly width?: number | undefined
  readonly collapsed?: boolean | undefined
  readonly dragging?: boolean | undefined
  readonly workspaceState?: WorkspacesState | undefined
  readonly selectedWorkspace?: Workspace | null | undefined
  readonly settingsOpen?: boolean | undefined
  readonly onSelectWorkspace?: ((workspace: Workspace) => void) | undefined
  readonly onOpenCommandMenu?: (() => void) | undefined
  readonly onCreateWorkspace?: (() => void) | undefined
  readonly onOpenSettings?: (() => void) | undefined
  readonly onToggle: () => void
}) {
  const sidebarStyle = {
    width: `${collapsed ? 56 : width}px`
  } satisfies CSSProperties

  return (
    <aside
      aria-label="Ace Studio Navigation"
      style={sidebarStyle}
      className={cn(
        "flex h-full shrink-0 flex-col overflow-hidden bg-sidebar text-sidebar-foreground select-none border-r border-sidebar-border transition-[width] duration-200 ease-out",
        dragging && "transition-none"
      )}
    >
      {/* Top Header */}
      <div
        className={cn(
          "flex h-[52px] shrink-0 items-center px-3.5",
          collapsed ? "justify-center px-0" : "justify-between"
        )}
      >
        {collapsed ? (
          <button
            type="button"
            onClick={onToggle}
            title="Expand sidebar"
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <PanelLeftOpen className="size-4" />
          </button>
        ) : (
          <>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg py-1 px-1 text-sm font-semibold text-foreground hover:opacity-90 transition-opacity"
            >
              {/* Brand Logo */}
              <div className="flex size-5 items-center justify-center rounded-[6px] bg-sidebar-primary">
                <div className="size-2 rounded-full bg-sidebar" />
              </div>
              <span className="text-foreground font-medium text-xs tracking-tight">Ace Studio</span>
              <ChevronDown className="size-3 text-muted-foreground" />
            </button>

            <button
              type="button"
              onClick={onToggle}
              title="Collapse sidebar"
              className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            >
              <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2" />
                <path d="M9 3v18" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Main Navigation Scroll Area */}
      <div className="custom-scroll flex min-h-0 flex-1 flex-col overflow-y-auto px-2.5 py-3 space-y-3.5">
        {/* Actions / Search Bar */}
        {!collapsed ? (
          <div className="flex items-center justify-between rounded-lg border border-input bg-secondary px-2.5 py-1.5 text-xs">
            <button
              type="button"
              onClick={onOpenCommandMenu}
              className="flex flex-1 items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <span className="font-mono text-[11px] text-muted-subtle">⌘</span>
              <span className="text-muted-foreground text-xs">Actions</span>
              <kbd className="ml-auto rounded bg-sidebar-accent px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground border border-input">
                K
              </kbd>
            </button>
            <div className="ml-2 flex items-center gap-1.5 border-l border-border pl-2 text-muted-subtle">
              <Megaphone className="size-3.5 hover:text-foreground cursor-pointer" />
              <Bookmark className="size-3.5 hover:text-foreground cursor-pointer" />
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="flex size-9 w-full items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <Search className="size-4" />
          </button>
        )}

        {/* Role Pill (Marketer) */}
        {!collapsed && (
          <div className="flex items-center gap-2 rounded-lg border border-input bg-sidebar-accent px-2.5 py-2 text-xs font-medium text-sidebar-accent-foreground">
            <div className="flex size-4 items-center justify-center text-teal">
              <svg className="size-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2a1 1 0 0 1 1 1v3.07a7.002 7.002 0 0 1 4.95 2.86l2.17-2.17a1 1 0 1 1 1.41 1.41l-2.17 2.17A7.002 7.002 0 0 1 21.07 15H24a1 1 0 1 1 0 2h-2.93a7.002 7.002 0 0 1-2.86 4.95l2.17 2.17a1 1 0 0 1-1.41 1.41l-2.17-2.17A7.002 7.002 0 0 1 13 21.07V24a1 1 0 1 1-2 0v-2.93a7.002 7.002 0 0 1-4.95-2.86l-2.17 2.17a1 1 0 0 1-1.41-1.41l2.17-2.17A7.002 7.002 0 0 1 2.93 17H0a1 1 0 1 1 0-2h2.93a7.002 7.002 0 0 1 2.86-4.95L3.62 7.88a1 1 0 1 1 1.41-1.41l2.17 2.17A7.002 7.002 0 0 1 11 6.07V3a1 1 0 0 1 1-1z" />
              </svg>
            </div>
            <span className="text-foreground text-xs font-medium">Marketer</span>
          </div>
        )}

        {/* Primary Navigation List */}
        <div className="space-y-0.5">
          {/* Home */}
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-normal transition-colors",
              collapsed && "justify-center px-0",
              "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <LayoutGrid className="size-4 shrink-0" />
            {!collapsed && <span>Home</span>}
          </button>

          {/* Analytics (Active) */}
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
              collapsed && "justify-center px-0",
              "bg-sidebar-accent text-foreground"
            )}
          >
            <svg className="size-4 shrink-0 text-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 3v18h18" />
              <path d="M18 9l-5 5-4-4-6 6" />
            </svg>
            {!collapsed && <span>Analytics</span>}
          </button>

          {/* Intelligence */}
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-normal transition-colors",
              collapsed && "justify-center px-0",
              "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Compass className="size-4 shrink-0" />
            {!collapsed && <span>Intelligence</span>}
          </button>

          {/* Automations */}
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-normal transition-colors",
              collapsed && "justify-center px-0",
              "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <GitFork className="size-4 shrink-0" />
            {!collapsed && <span>Automations</span>}
          </button>

          {/* MCP with New badge */}
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-normal transition-colors",
              collapsed && "justify-center px-0",
              "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Cpu className="size-4 shrink-0" />
            {!collapsed && (
              <>
                <span>MCP</span>
                <span className="ml-auto rounded-full bg-badge-blue px-2 py-0.5 text-[9px] font-bold text-white leading-none">
                  New
                </span>
              </>
            )}
          </button>
        </div>

        {/* Tools Section */}
        {!collapsed && (
          <div className="space-y-0.5">
            <div className="px-2.5 pt-1 text-[11px] font-medium text-muted-subtle">Tools</div>

            {/* Campaign */}
            <button
              type="button"
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1 text-xs font-normal text-sidebar-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <div className="flex size-4 items-center justify-center rounded-full bg-warning text-white">
                <div className="size-1.5 rounded-full bg-white" />
              </div>
              <span>Campaign</span>
            </button>

            {/* Creatives */}
            <button
              type="button"
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1 text-xs font-normal text-sidebar-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <div className="flex size-4 items-center justify-center rounded-full bg-chart-1 text-white">
                <div className="size-1.5 rounded-full bg-white" />
              </div>
              <span>Creatives</span>
            </button>

            {/* Briefs */}
            <button
              type="button"
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1 text-xs font-normal text-sidebar-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <div className="flex size-4 items-center justify-center rounded-[4px] bg-success text-white">
                <div className="size-1.5 rounded-full bg-white" />
              </div>
              <span>Briefs</span>
            </button>
          </div>
        )}

        {/* Awaiting action Section */}
        {!collapsed && (
          <div className="space-y-1">
            <div className="px-2.5 pt-1 text-[11px] font-medium text-muted-subtle">
              Awaiting action
            </div>

            <div className="space-y-0.5 text-[11px] text-muted-foreground">
              <div className="flex items-center gap-2 rounded-md px-2.5 py-1 hover:bg-secondary hover:text-foreground cursor-pointer">
                <span className="size-1.5 shrink-0 rounded-full bg-warning" />
                <span className="truncate">Approve 3 changes to the Me...</span>
              </div>

              <div className="flex items-center gap-2 rounded-md px-2.5 py-1 hover:bg-secondary hover:text-foreground cursor-pointer">
                <span className="size-1.5 shrink-0 rounded-full bg-warning" />
                <span className="truncate">Protect CPA or push volume i...</span>
              </div>

              <div className="flex items-center gap-2 rounded-md px-2.5 py-1 hover:bg-secondary hover:text-foreground cursor-pointer">
                <span className="size-1.5 shrink-0 rounded-full bg-warning" />
                <span className="truncate">GA4 disconnected mid-recap</span>
              </div>

              <button
                type="button"
                className="flex items-center gap-1 px-2.5 pt-0.5 text-[11px] text-muted-subtle hover:text-foreground"
              >
                <ChevronDown className="size-3" />
                <span>Show more</span>
              </button>
            </div>
          </div>
        )}

        {/* Recents Section */}
        {!collapsed && (
          <div className="space-y-1">
            <div className="px-2.5 pt-1 text-[11px] font-medium text-muted-subtle">Recents</div>

            <div className="space-y-0.5 text-[11px] text-muted-foreground">
              <div className="truncate rounded-md px-2.5 py-1 hover:bg-secondary hover:text-foreground cursor-pointer">
                Design a new user interface for t...
              </div>
              <div className="truncate rounded-md px-2.5 py-1 hover:bg-secondary hover:text-foreground cursor-pointer">
                Conduct a user research session...
              </div>
            </div>
          </div>
        )}

        {/* Bottom Section */}
        <div className="mt-auto pt-3 space-y-0.5 border-t border-sidebar-border">
          {/* Settings */}
          <button
            type="button"
            onClick={onOpenSettings}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-normal transition-colors",
              collapsed && "justify-center px-0",
              settingsOpen
                ? "bg-sidebar-accent text-foreground"
                : "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Sliders className="size-4 shrink-0" />
            {!collapsed && <span>Settings</span>}
          </button>

          {/* Integrations */}
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-normal transition-colors",
              collapsed && "justify-center px-0",
              "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Layers className="size-4 shrink-0" />
            {!collapsed && <span>Integrations</span>}
          </button>

          {/* Invite teammates */}
          <button
            type="button"
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-normal transition-colors",
              collapsed && "justify-center px-0",
              "text-sidebar-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <UserPlus className="size-4 shrink-0" />
            {!collapsed && <span>Invite teammates</span>}
          </button>
        </div>
      </div>
    </aside>
  )
}
