import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { AdminService } from '../../../core/services/admin.service';


import { Manager } from '../../../shared/models/admin/manager.model';
import { UserService } from '../../../core/services/user';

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

    leadId!: number;

    managers: Manager[] = [];

    form = this.fb.group({

        managerId: [0, Validators.required]

    });

    ngOnInit(): void {

        this.leadId = Number(
            this.route.snapshot.paramMap.get('id')
        );

        this.loadManagers();

    }

    loadManagers(): void {

        this.userService
            .getManagers()
            .subscribe({

                next: data => {

                    this.managers = data;

                },

                error: err => {

                    console.error(err);

                }

            });

    }

    assignManager(): void {

        if (this.form.invalid) {

            this.form.markAllAsTouched();

            return;

        }

        const request = {

            managerId: this.form.value.managerId!

        };

        this.adminService
            .assignManager(
                this.leadId,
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