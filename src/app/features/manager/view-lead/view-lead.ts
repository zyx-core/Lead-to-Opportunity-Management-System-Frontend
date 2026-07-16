import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { ManagerLeadService } from '../../../core/services/manager-lead.service';
import { ManagerLead } from '../../../shared/models/leads/manager-lead.model';
import { ToastService } from '../../../core/services/toast.service';
import { installDevToolsSignalFormatter } from '@angular/core/primitives/signals';

@Component({
  selector: 'app-view-lead',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './view-lead.html',
  styleUrl: './view-lead.scss'
})
export class ViewLead implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private leadService = inject(ManagerLeadService);
  private toastService = inject(ToastService);

  lead?: ManagerLead;
  showRejectForm = false;
  showModForm = false;

  rejectForm = this.fb.group({
    reason: ['', Validators.required]
  });

  modificationForm = this.fb.group({
    comment: ['', Validators.required]
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadLead(id);
  }

  isloading=false;

  loadLead(id: number): void {
    this.isloading = true;
    this.leadService.getLeadById(id).subscribe({
      next: (data) => {
        this.lead = data;
      },
      error: (err) => {
        this.isloading = false;
        console.error(err);
        this.toastService.error('Failed to load lead details');
      }
    });
    this.isloading = false;
  }

  toggleRejectForm(): void {
    this.showRejectForm = !this.showRejectForm;
    this.showModForm = false;
  }

  toggleModForm(): void {
    this.showModForm = !this.showModForm;
    this.showRejectForm = false;
  }

  approveLead(): void {
    if (!this.lead) {
      return;
    }
    const confirmed = confirm('Are you sure you want to approve this lead?');
    if (!confirmed) {
      return;
    }

    this.leadService.approveLead(this.lead.id).subscribe({
      next: () => {
        this.toastService.success('Lead Approved Successfully');
        this.router.navigate(['/manager/leads']);
      },
      error: (err) => {
        console.error(err);
        this.toastService.error('Failed to approve lead');
      }
    });
  }

  rejectLead(): void {
    if (this.rejectForm.invalid || !this.lead) {
      this.rejectForm.markAllAsTouched();
      return;
    }
    const confirmed = confirm('Are you sure you want to reject this lead permanently?');
    if (!confirmed) {
      return;
    }

    this.leadService.rejectLead(this.lead.id, {
      response: this.rejectForm.value.reason!
    }).subscribe({
      next: () => {
        this.toastService.success('Lead Rejected');
        this.router.navigate(['/manager/leads']);
      },
      error: (err) => {
        console.error(err);
        this.toastService.error('Failed to reject lead, lead under process');
      }
    });
  }

  requestModification(): void {
    if (this.modificationForm.invalid || !this.lead) {
      this.modificationForm.markAllAsTouched();
      return;
    }
    const confirmed = confirm('Are you sure you want to request revision comments for this lead?');
    if (!confirmed) {
      return;
    }

    this.leadService.requestModification(this.lead.id, {
      comment: this.modificationForm.value.comment!,
      
    }).subscribe({
      next: () => {
        this.toastService.success('Revision requested successfully');
        this.router.navigate(['/manager/leads']);
      },
      error: (err) => {
        console.error(err);
        this.toastService.error('Failed to request modification');
      }
    });
  }
}