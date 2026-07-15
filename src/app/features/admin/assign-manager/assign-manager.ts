import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { AdminService } from '../../../core/services/admin.service';


import { Manager } from '../../../shared/models/admin/manager.model';
import { UserService } from '../../../core/services/user';
import { LeadService } from '../../../core/services/lead';
import { Pipeline } from '../../../shared/models/admin/pipeline.model';

@Component({
    selector: 'app-assign-manager',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule
    ],
    templateUrl: './assign-manager.html',
    styleUrl: './assign-manager.scss'
})
export class AssignManagerComponent implements OnInit {

    private fb = inject(FormBuilder);

    private route = inject(ActivatedRoute);

    private router = inject(Router);

    private adminService = inject(AdminService);

    private userService = inject(UserService);

     

   isloading = false;

    leadId!: number;

    managers: Manager[] = [];
    pipeline: Pipeline[] = [];

    form = this.fb.group({

        managerId: [0, Validators.required],
        leadId: [0,Validators.required]
        

    });

    currentPage = 1;
    pageSize = 5;
    totalCount = 0;
    totalPages = 1;
    pageNumbers: number[] = [];
  

    ngOnInit(): void {

        this.loadPipeline();

        this.loadManagers();

    }

    

    loadManagers(): void {
        this.isloading= true;

        this.userService
            .getManagers()
            .subscribe({

                next: data => {

                    this.managers = data;

                },

                error: err => {
                    this.isloading = false;

                    console.error(err);

                }

            }); 
            this.isloading = false;

    }

     loadPipeline(): void {
        this.isloading = true;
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
                    this.isloading =false;
                }
            });
            this.isloading = false;
        }
    assignManager(): void {

        if (this.form.invalid) {

            this.form.markAllAsTouched();

            return;

        }

        const request = {

            managerId: this.form.value.managerId!,
            leadId: this.form.value.leadId!

        };

        this.adminService
            .assignManager(
                request
            )
            .subscribe({

                next: () => {

                    alert('Manager assigned successfully.');

                    this.router.navigate([
                        '/admin/dashboard'
                    ]);

                },

                error: err => {

                    console.error(err);

                    alert('Unable to assign manager.');

                }

            });

    }

}