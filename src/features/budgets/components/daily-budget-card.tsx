import { CalendarDays, Wallet } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/helpers/currency";
import type { DailyBudget } from "@/types/finance";

function formatCycleEndDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(`${value}T00:00:00`));
}

export function DailyBudgetCard({ budget }: { budget: DailyBudget }) {
  const utilization =
    budget.dailyAllowance > 0
      ? Math.min((budget.spentToday / budget.dailyAllowance) * 100, 100)
      : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>Budget harian</CardTitle>
            <CardDescription className="mt-1">
              Alokasi harian sampai tanggal 25, dengan sisa yang diteruskan ke besok.
            </CardDescription>
          </div>
          <Wallet className="h-5 w-5 shrink-0 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-background/70 p-4">
            <p className="text-sm text-muted-foreground">Budget hari ini</p>
            <p className="mt-2 break-words text-lg font-semibold">
              {formatCurrency(budget.dailyAllowance)}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-background/70 p-4">
            <p className="text-sm text-muted-foreground">Terpakai</p>
            <p className="mt-2 break-words text-lg font-semibold">{formatCurrency(budget.spentToday)}</p>
          </div>
          <div className="rounded-2xl border border-border bg-background/70 p-4">
            <p className="text-sm text-muted-foreground">
              {budget.remainingToday >= 0 ? "Sisa hari ini" : "Melebihi budget"}
            </p>
            <p className="mt-2 break-words text-lg font-semibold">
              {formatCurrency(Math.abs(budget.remainingToday))}
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <Progress value={utilization} />
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>
              {budget.remainingToday >= 0
                ? "Sisa hari ini otomatis menambah budget besok."
                : "Pengeluaran hari ini sudah melewati alokasi."}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {budget.daysRemaining} hari tersisa sampai {formatCycleEndDate(budget.cycleEndDate)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
