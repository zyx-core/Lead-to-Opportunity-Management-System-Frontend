import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/employee.dashboard.service';
import { EmployeeDashboard } from '../../../shared/models/dashboard/employee-dashboard.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule,
    RouterModule
  ],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.scss'
})
export class EmployeeDashboardComponent implements OnInit {
  // Step 4: Inject the Dashboard Service using modern Angular inject()
  private dashboardService = inject(DashboardService);

  // Property to hold the dashboard data (initially undefined while loading)
  dashboard?: EmployeeDashboard;

  // Implement OnInit lifecycle hook
  ngOnInit(): void {
    this.loadDashboard();
  }

  // Fetch the data from the service stream
  loadDashboard(): void {
    this.dashboardService.getEmployeeDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
      },
      error: (err) => {
        console.error('Failed to load employee dashboard data:', err);
      }
    });
  }
}