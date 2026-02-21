import { type ComponentType } from "react"
import {
  Outlet,
  useNavigate,
  useRouterState,
} from "@tanstack/react-router"
import {
  BarChart3,
  FolderKanban,
  LayoutDashboard,
  Moon,
  Search,
  Settings,
  Sun,
  User,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useTheme } from "@/providers/theme-provider"

type NavItem = {
  to: "/dashboard" | "/projects" | "/analytics" | "/settings"
  label: string
  icon: ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { to: "/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
]

export function AppShell() {
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/40 via-background to-background">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-20 flex-col items-center border-r border-border/70 bg-sidebar/80 py-6 backdrop-blur">
        <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
          A
        </div>
        <nav className="flex w-full flex-col items-center gap-2 px-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.to

            return (
              <Button
                key={item.to}
                variant={isActive ? "secondary" : "ghost"}
                className="h-14 w-full flex-col gap-1 rounded-xl px-1 text-[11px]"
                onClick={() => navigate({ to: item.to })}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Button>
            )
          })}
        </nav>
      </aside>

      <header className="fixed right-6 top-5 z-30">
        <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/85 p-2 shadow-lg backdrop-blur">
          <div className="relative w-64 max-sm:w-44">
            <Search className="text-muted-foreground pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
            <Input className="pl-9" placeholder="Search..." />
          </div>
          <Button size="icon" variant="outline" onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button size="icon" variant="outline" aria-label="Open profile">
            <User className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <main className="ml-20 px-6 pb-8 pt-28 max-sm:px-4">
        <Outlet />
      </main>
    </div>
  )
}
