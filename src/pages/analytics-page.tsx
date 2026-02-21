import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AnalyticsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <section className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur">
        <h1 className="text-3xl font-semibold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
          Static analytics surface for chart, KPI, and report modules.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {["Traffic overview", "Conversion funnel", "Retention summary"].map((card) => (
          <Card key={card} className="bg-card/85">
            <CardHeader>
              <CardTitle className="text-base">{card}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Placeholder content for the analytics page.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
