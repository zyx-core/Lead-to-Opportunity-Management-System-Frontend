import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { AdminService } from '../../../../core/services/admin.service';

@Component({
    selector: 'app-edit-user',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule
    ],
    templateUrl: './edit-user.html',
    styleUrl: './edit-user.scss'
})
export class EditUserComponent implements OnInit {

    private fb = inject(FormBuilder);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private adminService = inject(AdminService);

    userId!: number;

    userForm = this.fb.group({

        firstName: ['', Validators.required],

        lastName: ['', Validators.required],

        email: ['', [Validators.required, Validators.email]],

        role: ['', Validators.required],

        region: ['', Validators.required]

    });

    ngOnInit(): void {

        this.userId = Number(
            this.route.snapshot.paramMap.get('id')
        );

        this.loadUser();

    }

    loadUser(): void {

        this.adminService
            .getUserById(this.userId)
            .subscribe({

                next: data => {

                    this.userForm.patchValue(data);

                },

                error: err => {

                    console.error(err);

                }

            });

    }

    updateUser(): void {

        if (this.userForm.invalid) {

            this.userForm.markAllAsTouched();

            return;

        }

        const request = {

            firstName: this.userForm.value.firstName!,

            lastName: this.userForm.value.lastName!,

            email: this.userForm.value.email!,

            role: this.userForm.value.role!,

            region: this.userForm.value.region!

        };

        this.adminService
            .updateUser(
                this.userId,
                request
            )
            .subscribe({

                next: () => {

                    alert('User updated successfully.');

                    this.router.navigate([
                        '/admin/users'
                    ]);

                },

                error: err => {

                    console.error(err);

                    alert('Unable to update user.');

                }

            });

    }

}