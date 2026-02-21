import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur">
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
          Reusable starter shell with a fixed sidebar and floating utility header.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {["Recent activity", "Upcoming tasks", "Quick links"].map((card) => (
          <Card key={card} className="bg-card/85">
            <CardHeader>
              <CardTitle className="text-base">{card}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Placeholder content for the dashboard page.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
