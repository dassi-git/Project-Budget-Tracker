import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.interface';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  loading = false;
  error: string | null = null;

  constructor(private projectService: ProjectService) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  /**
   * Load all projects from the API
   */
  loadProjects(): void {
    this.loading = true;
    this.error = null;
    
    this.projectService.getProjects().subscribe({
      next: (data: Project[]) => {
        this.projects = data;
        this.loading = false;
        console.log('Projects loaded successfully:', data);
      },
      error: (err: any) => {
        console.error('Error loading projects:', err);
        console.error('Error status:', err.status);
        console.error('Error message:', err.message);
        
        if (err.status === 0) {
          this.error = 'שגיאה בחיבור לשרת. וודא שהשרת פועל ו-CORS מוגדר';
        } else if (err.status === 404) {
          this.error = 'API לא נמצא. בדוק את כתובת השרת';
        } else {
          this.error = `שגיאה בטעינת הפרויקטים: ${err.message || err.status}`;
        }
        this.loading = false;
      }
    });
  }

  /**
   * Calculate remaining budget for a project
   */
  getRemainingBudget(project: Project): number {
    return project.totalBudget - project.usedBudget;
  }

  /**
   * Check if project has budget overrun
   */
  hasOverrun(project: Project): boolean {
    return project.usedBudget > project.totalBudget;
  }

  /**
   * Calculate total used budget across all projects
   */
  getTotalUsedBudget(): number {
    return this.projects.reduce((sum, project) => sum + project.usedBudget, 0);
  }

  /**
   * Add expense to a project
   */
  addExpense(project: Project): void {
    const amountStr = prompt(`הכנס סכום הוצאה עבור פרויקט "${project.projectName}":`);
    
    if (amountStr === null) {
      return; // User cancelled
    }

    const amount = parseFloat(amountStr);
    
    if (isNaN(amount) || amount <= 0) {
      alert('נא להכניס סכום חוקי');
      return;
    }

    this.projectService.addExpense(project.id, amount).subscribe({
      next: () => {
        // Update the local data
        project.usedBudget += amount;
        alert('ההוצאה נוספה בהצלחה!');
      },
      error: (err: any) => {
        alert('שגיאה בהוספת ההוצאה');
        console.error('Error adding expense:', err);
      }
    });
  }
}
