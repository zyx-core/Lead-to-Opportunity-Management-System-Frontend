
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';

import { LoginRequest } from '../../../shared/models/auth/login-request.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private fb = inject(FormBuilder);

private authService = inject(AuthService);

private router = inject(Router);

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

    if (this.loginForm.invalid) {
        this.loginForm.markAllAsTouched();
        return;
    }

    const request: LoginRequest = {
        email: this.loginForm.value.email!,
        password: this.loginForm.value.password!
    };

    this.authService.login(request).subscribe({

  next: (response) => {

    console.log('Login Success', response);

    this.authService.saveToken(response.token);

    const role = this.authService.getRole();

    console.log('Role:', role);

    switch (role) {

      case 'Employee':
        console.log('Navigating to Employee Dashboard');
        this.router.navigate(['/employee/dashboard']);
        break;

      case 'Manager':
        console.log('Navigating to Manager Dashboard');
        this.router.navigate(['/manager/dashboard']);
        break;

      case 'Admin':
        console.log('Navigating to Admin Dashboard');
        this.router.navigate(['/admin/dashboard']);
        break;

      default:
        console.log('Unknown Role');
        this.router.navigate(['/login']);
    }

  },

  error: (err) => {

    console.error(err);

  }

});

}
}