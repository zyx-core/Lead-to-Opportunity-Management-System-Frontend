import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { AdminService } from '../../../../core/services/admin.service';
import { ToastService } from '../../../../core/services/toast.service';

@Component({
    selector: 'app-create-user',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule
    ],
    templateUrl: './create-user.html',
    styleUrl: './create-user.scss'
})
export class CreateUserComponent {
    private fb = inject(FormBuilder);
    private adminService = inject(AdminService);
    private router = inject(Router);
    private toastService = inject(ToastService);

    isLoading = false;

    userForm = this.fb.group({
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        role: ['Employee', Validators.required],
        region: ['', Validators.required]
    });

    createUser(): void {

      
        if (this.userForm.invalid) {
            this.userForm.markAllAsTouched();
            this.toastService.warning('Please fill in all required fields correctly');
            return;
        }

        this.isLoading = true;
        const request = {
            firstName: this.userForm.value.firstName!,
            lastName: this.userForm.value.lastName!,
            email: this.userForm.value.email!,
            password: this.userForm.value.password!,
            role: this.userForm.value.role!,
            region: this.userForm.value.region!
        };

        this.adminService.createUser(request).subscribe({
            next: () => {
                this.isLoading = false;
                this.toastService.success('User created successfully');
                this.router.navigate(['/admin/users']);
            },
            error: err => {
                this.isLoading = false;
                console.error(err);
                this.toastService.error('Failed to create user account');
            }
        });
    }
}