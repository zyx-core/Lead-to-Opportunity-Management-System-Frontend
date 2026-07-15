import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../shared/models/auth/login-request.model';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  public toastService = inject(ToastService);

  isLoading = false;
  errorMessage: string | null = null;
  toasts$ = this.toastService.toasts$;

  loginForm = this.fb.group({
    email: ['', [
      Validators.required,
      Validators.email
    ]],
    password: ['', [
      Validators.required,
      Validators.minLength(6)
    ]]
  });

  login(): void {
    this.errorMessage = null;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    const request: LoginRequest = {
      email: this.loginForm.value.email!,
      password: this.loginForm.value.password!
    };

    this.authService.login(request).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.authService.saveToken(response.token);
        this.toastService.success('Sign in successful');

        const role = this.authService.getRole();
        switch (role) {
          case 'Employee':
            this.router.navigate(['/employee/dashboard']);
            break;
          case 'Manager':
            this.router.navigate(['/manager/dashboard']);
            break;
          case 'Admin':
            this.router.navigate(['/admin/dashboard']);
            break;
          default:
            this.toastService.warning('Unknown account permissions role');
            this.router.navigate(['/login']);
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error(err);
        this.errorMessage = 'Invalid email or password. Please try again.';
        this.toastService.error('Sign in failed. Invalid credentials.');
      }
    });
  }
}