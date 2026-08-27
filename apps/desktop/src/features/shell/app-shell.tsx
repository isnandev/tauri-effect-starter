import type { Workspace } from "@starter/contracts"
import type { ReactNode } from "react"

import type { WorkspacesState } from "@/features/workspaces/use-workspaces"
import { cn } from "@/lib/utils"
import { SIDEBAR, useSidebar } from "./use-sidebar"
import { Sidebar } from "./sidebar"

export function AppShell({
  activeSection,
  autoCollapseSidebar,
  sidebarBackgroundOpacity,
  sidebarWidth,
  sidebarCollapsed,
  settingsReady,
  workspaceState,
  selectedWorkspace,
  settingsOpen = false,
  header,
  children,
  onPreferencesChange,
  onSelectWorkspace,
  onOpenCommandMenu,
  onCreateWorkspace,
  onOpenSettings
}: {
  readonly activeSection?: string
  readonly autoCollapseSidebar: boolean
  readonly sidebarBackgroundOpacity: number
  readonly sidebarWidth: number
  readonly sidebarCollapsed: boolean
  readonly settingsReady: boolean
  readonly workspaceState?: WorkspacesState
  readonly selectedWorkspace?: Workspace | null
  readonly settingsOpen?: boolean | undefined
  readonly header?: ReactNode
  readonly children: ReactNode
  readonly onPreferencesChange: (preferences: {
    readonly width: number
    readonly collapsed: boolean
  }) => void
  readonly onSelectWorkspace?: (workspace: Workspace) => void
  readonly onOpenCommandMenu?: () => void
  readonly onCreateWorkspace?: () => void
  readonly onOpenSettings?: (() => void) | undefined
}) {
  const sidebar = useSidebar(
    autoCollapseSidebar,
    { width: sidebarWidth, collapsed: sidebarCollapsed },
    settingsReady,
    onPreferencesChange
  )

  return (
    <div
      className={cn(
        "flex h-full min-h-0 bg-background",
        sidebar.dragging && "cursor-col-resize select-none"
      )}
    >
      <Sidebar
        activeKey={activeSection}
        backgroundOpacity={sidebarBackgroundOpacity}
        width={sidebar.width}
        collapsed={sidebar.collapsed}
        dragging={sidebar.dragging}
        workspaceState={workspaceState}
        selectedWorkspace={selectedWorkspace}
        settingsOpen={settingsOpen}
        onSelectWorkspace={onSelectWorkspace}
        onOpenCommandMenu={onOpenCommandMenu}
        onCreateWorkspace={onCreateWorkspace}
        onOpenSettings={onOpenSettings}
        onToggle={sidebar.toggle}
      />

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize sidebar"
        aria-valuemin={SIDEBAR.minWidth}
        aria-valuemax={SIDEBAR.maxWidth}
        aria-valuenow={sidebar.width}
        tabIndex={0}
        onPointerDown={sidebar.startResize}
        onPointerMove={sidebar.resize}
        onPointerUp={sidebar.endResize}
        onPointerCancel={sidebar.endResize}
        onKeyDown={sidebar.onDividerKeyDown}
        className={cn(
          "relative z-10 w-px shrink-0 cursor-col-resize touch-none outline-none",
          "after:absolute after:inset-y-0 after:-left-2 after:w-[17px]",
          "before:absolute before:inset-y-0 before:left-0 before:w-px before:transition-colors",
          sidebar.dragging
            ? "before:bg-ring"
            : "before:bg-transparent hover:before:bg-ring/50"
        )}
      />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-background">
        {header}

        <main
          id="main-content"
          tabIndex={-1}
          className="min-h-0 min-w-0 flex-1 overflow-y-scroll overscroll-none"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
