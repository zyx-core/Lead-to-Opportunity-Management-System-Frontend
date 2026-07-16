import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { LeadService } from '../../../core/services/lead';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-create-lead',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './create-lead.html',
  styleUrl: './create-lead.scss'
})
export class CreateLeadComponent {
  private fb = inject(FormBuilder);
  private leadService = inject(LeadService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  isloading = false;
  readonly mobilePattern = '^[0-9]{10}$';

  leadForm = this.fb.group(
    {
    
    companyName: ['', Validators.required],
    contactName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required,Validators.pattern(this.mobilePattern)]],
    requirement: ['', Validators.required],
    estimatedValue: [0, [Validators.required, Validators.min(1)]],
    source: ['', Validators.required],
    region: ['', Validators.required]
  });

  createLead(): void {
    
    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      this.toastService.warning('Please fill in all required fields correctly');
      return;
    }
     this.isloading = true;

   
    const request = {
      companyName: this.leadForm.value.companyName!,
      contactName: this.leadForm.value.contactName!,
      email: this.leadForm.value.email!,
      phone: this.leadForm.value.phone!,
      requirement: this.leadForm.value.requirement!,
      estimatedValue: this.leadForm.value.estimatedValue!,
      source: this.leadForm.value.source!,
      region: this.leadForm.value.region!
    };

    this.leadService.createLead(request).subscribe({
      next: () => {
        this.isloading = false;
        this.toastService.success('Lead created successfully');
        this.router.navigate(['/employee/leads']);
      },
      error: (err: any) => {
       this.isloading = false;
        console.error(err);
        this.toastService.error('Failed to create lead. Please check connection and try again.');
      }
    });
    this.isloading = false;
  }
}