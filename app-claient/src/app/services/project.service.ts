import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../models/project.interface';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private apiUrl = 'https://localhost:7226/api/Projects'; // עדכן את הפורט בהתאם לשרת שלך

  constructor(private http: HttpClient) { }

  /**
   * Get all projects
   */
  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl);
  }

  /**
   * Get projects with overruns (optional - if needed)
   */
  getProjectsOverruns(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/overruns`);
  }

  /**
   * Add expense to a specific project
   * @param id Project ID
   * @param amount Amount to add to usedBudget
   */
  addExpense(id: number, amount: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/addExpense`, { amount });
  }
}
