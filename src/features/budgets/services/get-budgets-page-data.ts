import { getCurrentUser } from "@/lib/auth/get-current-user";
import { buildBudgetProgress, buildDailyBudget } from "@/services/finance-analytics";
import { getFinanceSnapshot } from "@/services/finance-repository";

export async function getBudgetsPageData() {
  const user = await getCurrentUser();
  const snapshot = await getFinanceSnapshot(user);

  return {
    user,
    dailyBudget: buildDailyBudget(snapshot.wallets, snapshot.transactions),
    budgets: buildBudgetProgress(snapshot.budgets, snapshot.categories, snapshot.transactions)
  };
}

