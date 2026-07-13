import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LeadService } from '../../../core/services/lead';


@Component({
  selector: 'app-edit-lead',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './edit-lead.html',
  styleUrl: './edit-lead.scss'
})
export class EditLeadComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private leadService = inject(LeadService);
  private fb = inject(FormBuilder);

  // Track the ID of the current lead being edited
  private leadId!: number;

  // Step 4: Reusing the exact layout structure from Create Lead
  leadForm = this.fb.group({
    companyName: ['', Validators.required],
    contactName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    requirement: ['', Validators.required],
    estimatedValue: [0, [Validators.required, Validators.min(0)]],
    source: ['', Validators.required],
    region: ['', Validators.required]
  });

  // Step 5: Read route parameter on initialization
  ngOnInit(): void {
    this.leadId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.leadId) {
      this.loadLead(this.leadId);
    }
  }

  // Step 6: Fetch lead data and inject it into the reactive form controls
  loadLead(id: number): void {
    console.log("Loading lead with id :",id)
    this.leadService.getLead(id).subscribe({
      next: (lead) => {

         console.log('Lead:', lead);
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
      },
      error: (err) => {
        console.error('Failed to load lead details:', err);
      }
    });
  }

  // Step 7: Handle form submission via HTTP PUT
  updateLead(): void {
    if (this.leadForm.invalid) {
      this.leadForm.markAllAsTouched();
      return;
    }

    // Ensure type safety across fields for backend binding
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
        this.router.navigate(['/employee/leads']);
      },
      error: (err) => {
        console.error('Failed to update lead:', err);
      }
    });
  }
}