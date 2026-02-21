import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router"

import { AppShell } from "@/layout/app-shell"
import { AnalyticsPage } from "@/pages/analytics-page"
import { DashboardPage } from "@/pages/dashboard-page"
import { ProjectsPage } from "@/pages/projects-page"
import { SettingsPage } from "@/pages/settings-page"

const rootRoute = createRootRoute({
  component: Outlet,
})

const appShellRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app-shell",
  component: AppShell,
})

const indexRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" })
  },
})

const dashboardRoute = createRoute({
  getParentRoute: () => appShellRoute,
  path: "dashboard",
  component: DashboardPage,
})

const projectsRoute = createRoute({
  getParentRoute: () => appShellRoute,
  path: "projects",
  component: ProjectsPage,
})

const analyticsRoute = createRoute({
  getParentRoute: () => appShellRoute,
  path: "analytics",
  component: AnalyticsPage,
})

const settingsRoute = createRoute({
  getParentRoute: () => appShellRoute,
  path: "settings",
  component: SettingsPage,
})

const routeTree = rootRoute.addChildren([
  indexRedirectRoute,
  appShellRoute.addChildren([
    dashboardRoute,
    projectsRoute,
    analyticsRoute,
    settingsRoute,
  ]),
])

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  defaultPreloadStaleTime: 0,
  defaultNotFoundComponent: () => <div className="p-6">Page not found</div>,
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}
