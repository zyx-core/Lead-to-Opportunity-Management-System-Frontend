import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminService } from '../../../core/services/admin.service';
import { Pipeline } from '../../../shared/models/admin/pipeline.model';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule
    ],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.scss'
})
export class AdminDashboardComponent implements OnInit {

    private adminService = inject(AdminService);

    pipeline: Pipeline[] = [];

    ngOnInit(): void {

        this.loadPipeline();

    }

    loadPipeline(): void {

        this.adminService
            .getPipeline()
            .subscribe({

                next: data => {

                    this.pipeline = data;

                },

                error: err => {

                    console.error(err);

                }

            });

    }

}