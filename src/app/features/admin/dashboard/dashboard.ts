import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminService } from '../../../core/services/admin.service';
import { Pipeline } from '../../../shared/models/admin/pipeline.model';
import { ManagerWorkload } from '../../../shared/models/dashboard/manager-workload.model';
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
    workload: ManagerWorkload[] = [];

    // Pagination
    currentPage = 1;
    pageSize = 5;
    totalCount = 0;
    totalPages = 1;
    pageNumbers: number[] = [];
    isloading = false;

    ngOnInit(): void {
        this.loadPipeline();
        this.loadWorkload();
    }

    loadPipeline(): void {
        this.isloading=true;
        this.adminService
            .getPipeline(this.currentPage, this.pageSize)
            .subscribe({
                next: data => {
                    this.pipeline = data.items;
                    this.totalCount = data.totalCount;
                    this.totalPages = Math.ceil(this.totalCount / this.pageSize);
                    this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
                },
                error: err => {
                    console.error(err);
                    this.isloading = false;
                }
            });
            this.isloading=false;
    }

    setPage(page: number): void {
        if (page < 1 || page > this.totalPages) {
            return;
        }
        this.currentPage = page;
        this.loadPipeline();
    }

    min(a: number, b: number): number {
        return Math.min(a, b);
    }

    loadWorkload(): void {
        this.isloading = true;

        this.adminService
            .getManagerWorkload()
            .subscribe({

                next: data => {

                    this.workload = data;

                },

                error: err => {
                    this.isloading = false;

                    console.error(err);

                }

            });
            this.isloading = false;

    }

}