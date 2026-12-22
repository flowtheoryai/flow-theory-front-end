export const TASKS = ["followUp", "dataEntry", "scheduling", "documents", "invoicing", "reporting"] as const;
export type Task = (typeof TASKS)[number];
export const WORK_WEEKS = 48;

export interface CalcInput {
  hours: Record<Task, number>; // hours a week, whole team
  rate: number; // cost of one hour
  share: number; // percent of the work a system could take over (the visitor's own assumption)
}

export function calcHours({ hours, rate, share }: CalcInput) {
  const week = TASKS.reduce((s, k) => s + (hours[k] || 0), 0);
  const year = week * WORK_WEEKS;
  const top = week ? TASKS.reduce((a, b) => (hours[b] > hours[a] ? b : a)) : null;
  return {
    week,
    yearHours: year,
    yearCost: Math.round(year * rate),
    backWeek: Math.round(((week * share) / 100) * 10) / 10,
    backCost: Math.round((year * rate * share) / 100),
    top: top as Task | null,
  };
}
