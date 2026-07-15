import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/employee.dashboard.service';
import { EmployeeDashboard } from '../../../shared/models/dashboard/employee-dashboard.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.scss'
})
export class EmployeeDashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);
  dashboard?: EmployeeDashboard;

   isloading = false;

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.isloading = true;
    this.dashboardService.getEmployeeDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
      },
      error: (err) => {
        console.error('Failed to load employee dashboard data:', err);
        this.isloading = false;
      }
    });
    this.isloading = false;
  }

  get totalLeads(): number {
    return this.dashboard?.totalLeads ?? 0;
  }

  get approvedPercent(): number {
    if (!this.totalLeads) return 0;
    return Math.round(((this.dashboard?.approvedLeads ?? 0) / this.totalLeads) * 100);
  }

  get reviewPercent(): number {
    if (!this.totalLeads) return 0;
    return Math.round(((this.dashboard?.underReviewLeads ?? 0) / this.totalLeads) * 100);
  }

  get draftPercent(): number {
    if (!this.totalLeads) return 0;
    return Math.round(((this.dashboard?.draftLeads ?? 0) / this.totalLeads) * 100);
  }

  get modReqPercent(): number {
    if (!this.totalLeads) return 0;
    return Math.round(((this.dashboard?.modificationRequestedLeads ?? 0) / this.totalLeads) * 100);
  }

  get rejectedPercent(): number {
    if (!this.totalLeads) return 0;
    return Math.round(((this.dashboard?.rejectedLeads ?? 0) / this.totalLeads) * 100);
  }

  get approvalRatioApproved(): number {
    const resolved = (this.dashboard?.approvedLeads ?? 0) + (this.dashboard?.rejectedLeads ?? 0);
    if (!resolved) return 0;
    return Math.round(((this.dashboard?.approvedLeads ?? 0) / resolved) * 100);
  }

  get approvalRatioRejected(): number {
    const resolved = (this.dashboard?.approvedLeads ?? 0) + (this.dashboard?.rejectedLeads ?? 0);
    if (!resolved) return 0;
    return Math.round(((this.dashboard?.rejectedLeads ?? 0) / resolved) * 100);
  }
}