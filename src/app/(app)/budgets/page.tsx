import { PageHeader } from "@/components/layout/page-header";
import { DailyBudgetCard } from "@/features/budgets/components/daily-budget-card";
import { BudgetList } from "@/features/budgets/components/budget-list";
import { getBudgetsPageData } from "@/features/budgets/services/get-budgets-page-data";

export default async function BudgetsPage() {
  const data = await getBudgetsPageData();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Budgets"
        title="Atur budget harian dan kategori."
        description="Lihat alokasi harian sampai tanggal 25 dan pantau pemakaian budget per kategori."
      />
      <DailyBudgetCard budget={data.dailyBudget} />
      <BudgetList budgets={data.budgets} />
    </div>
  );
}

