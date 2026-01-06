import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Project {
  id: number;
  projectName: string;
  totalBudget: number;
  usedBudget: number;
  isActive: boolean;
  endDate: string;
  remainingBudget: number;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private baseUrl = 'https://localhost:7226/api/Projects';

  constructor(private http: HttpClient) {}

  addExpense(projectId: number, amount: number): Observable<Project> {
    return this.http.put<Project>(`${this.baseUrl}/${projectId}/addExpense`, { amount });
  }
}