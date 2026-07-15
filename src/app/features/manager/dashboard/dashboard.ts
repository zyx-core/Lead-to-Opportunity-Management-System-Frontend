import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardService } from '../../../core/services/manager-dashboard.service';
import { ManagerDashboard, OpportunityStageCount } from '../../../shared/models/dashboard/manager-dashboard';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class ManagerDashboardComponent implements OnInit {

    private dashboardService = inject(DashboardService);

    dashboard?: ManagerDashboard;
    

    ngOnInit(): void {

        this.loadDashboard();

    }
    isloading = false;

    loadDashboard(): void {
        this.isloading =true;
        this.dashboardService
            .getManagerDashboard()
            .subscribe({

                next: (data:ManagerDashboard) => {

                    this.dashboard = data;

                },

                error: (err: any) => {
                    this.isloading=false;

                    console.error(err);

                }

            });
            
            this.isloading=false;

    }

}