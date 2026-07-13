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

  lead?: ManagerLead;

  rejectForm = this.fb.group({
    reason: ['', Validators.required]
  });

  modificationForm = this.fb.group({
    comment: ['', Validators.required]
  });

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.loadLead(id);

  }

  loadLead(id: number): void {

    this.leadService.getLeadById(id).subscribe({

      next: (data) => {

        this.lead = data;

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  approveLead(): void {

    if (!this.lead) {
      return;
    }

    this.leadService
      .approveLead(this.lead.id)
      .subscribe({

        next: () => {

          alert('Lead Approved Successfully');

          this.router.navigate([
            '/manager/leads'
          ]);

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  rejectLead(): void {

    if (this.rejectForm.invalid || !this.lead) {

      this.rejectForm.markAllAsTouched();

      return;

    }

    this.leadService
      .rejectLead(
        this.lead.id,
        {
          response: this.rejectForm.value.reason!
        }
      )
      .subscribe({

        next: () => {

          alert('Lead Rejected');

          this.router.navigate([
            '/manager/leads'
          ]);

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

  requestModification(): void {

    if (this.modificationForm.invalid || !this.lead) {

      this.modificationForm.markAllAsTouched();

      return;

    }

    this.leadService
      .requestModification(
        this.lead.id,
        {
          comment: this.modificationForm.value.comment!
        }
      )
      .subscribe({

        next: () => {

          alert('Modification Requested');

          this.router.navigate([
            '/manager/leads'
          ]);

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

}