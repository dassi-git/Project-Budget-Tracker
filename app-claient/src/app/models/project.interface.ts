export interface Project {
  id: number;
  name: string;
  totalBudget: number;
  usedBudget: number;
  description?: string;
  startDate?: string;
  endDate?: string;
}
