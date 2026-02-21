import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur">
        <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
          Demo project page to test app-level navigation and layout spacing.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {["Project timeline", "Team members", "Status updates"].map((card) => (
          <Card key={card} className="bg-card/85">
            <CardHeader>
              <CardTitle className="text-base">{card}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Placeholder content for the projects page.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
