import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AdminService } from '../../../../core/services/admin.service';

@Component({
    selector: 'app-create-user',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule
    ],
    templateUrl: './create-user.html',
    styleUrl: './create-user.scss'
})
export class CreateUserComponent {

    private fb = inject(FormBuilder);

    private adminService = inject(AdminService);

    private router = inject(Router);

    userForm = this.fb.group({

        firstName: ['', Validators.required],

        lastName: ['', Validators.required],

        email: ['', [Validators.required, Validators.email]],

        password: ['', Validators.required],

        role: ['Employee', Validators.required],

        region: ['', Validators.required]

    });

    createUser(): void {

        if (this.userForm.invalid) {

            this.userForm.markAllAsTouched();

            return;

        }

        const request = {

    firstName: this.userForm.value.firstName!,

    lastName: this.userForm.value.lastName!,

    email: this.userForm.value.email!,

    password: this.userForm.value.password!,

    role: this.userForm.value.role!,

    region: this.userForm.value.region!

};

this.adminService
    .createUser(request)
            .subscribe({

                next: () => {

                    alert('User created successfully.');

                    this.router.navigate([
                        '/admin/users'
                    ]);

                },

                error: err => {

                    console.error(err);

                    alert('Unable to create user.');

                }

            });

    }

}