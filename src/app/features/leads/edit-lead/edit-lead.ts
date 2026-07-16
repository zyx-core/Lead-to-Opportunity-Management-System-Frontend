import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { LeadService } from '../../../core/services/lead';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-edit-lead',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './edit-lead.html',
  styleUrl: './edit-lead.scss'
})
export class EditLeadComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private leadService = inject(LeadService);
  private fb = inject(FormBuilder);
  private toastService = inject(ToastService);
readonly mobilePattern = '^[0-9]{10}$';
  private leadId!: number;
  isLoading = false;

  leadForm = this.fb.group({
    companyName: ['', Validators.required],
    contactName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required,Validators.pattern(this.mobilePattern)]],
    requirement: ['', Validators.required],
    estimatedValue: [0, [Validators.required, Validators.min(1)]],
    source: ['', Validators.required],
    region: ['', Validators.required]
  });

  ngOnInit(): void {
    
    this.leadId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.leadId) {
      this.loadLead(this.leadId);
    }
  }

  loadLead(id: number): void {
    
    this.leadService.getLead(id).subscribe({
      next: (lead) => {
        this.isLoading = true;
        this.leadForm.patchValue({
          companyName: lead.companyName,
          contactName: lead.contactName,
          email: lead.email,
          phone: lead.phone,
          requirement: lead.requirement,
          estimatedValue: lead.estimatedValue,
          source: lead.source,
          region: lead.region
        }); 
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading=false;
        console.error('Failed to load lead details:', err);
        this.toastService.error('Failed to load lead details');
      }
    });
    this.isLoading=false;
  }

  updateLead(): void {
    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      this.toastService.warning('Please fill in all required fields correctly');
      return;
    }

    this.isLoading = true;
    const request = {
      companyName: this.leadForm.value.companyName!,
      contactName: this.leadForm.value.contactName!,
      email: this.leadForm.value.email!,
      phone: this.leadForm.value.phone!,
      requirement: this.leadForm.value.requirement!,
      estimatedValue: Number(this.leadForm.value.estimatedValue),
      source: this.leadForm.value.source!,
      region: this.leadForm.value.region!
    };

    this.leadService.updateLead(this.leadId, request).subscribe({
      next: () => {
        this.isLoading = false;
        this.toastService.success('Lead updated successfully');
        this.router.navigate(['/employee/leads']);
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Failed to update lead:', err);
        this.toastService.error('Failed to update lead details. Please try again.');
      }
    });
  }
}