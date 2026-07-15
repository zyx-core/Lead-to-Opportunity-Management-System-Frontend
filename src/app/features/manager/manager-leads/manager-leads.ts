import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ManagerLeadService } from '../../../core/services/manager-lead.service';
import { ManagerLead } from '../../../shared/models/leads/manager-lead.model';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-manager-leads',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './manager-leads.html',
  styleUrl: './manager-leads.scss'
})
export class ManagerLeadsComponent implements OnInit {
  private leadService = inject(ManagerLeadService);
  private toastService = inject(ToastService);

  leads: ManagerLead[] = [];
  totalCount = 0;

  currentPage = 1;
  pageSize = 5;
  totalPages = 1;
  pageNumbers: number[] = [];

  ngOnInit(): void {
    this.loadLeads();
  }
  isloading = false;
  loadLeads(): void {
    this.isloading=true;
    this.leadService.getAssignedLeads(this.currentPage, this.pageSize).subscribe({
      next: (data) => {
        this.leads = data.items;
        this.totalCount = data.totalCount;
        this.totalPages = data.totalPages;
        this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
      },
      error: (err) => {
        console.error(err);
        this.toastService.error('Failed to load assigned leads');
        this.isloading=false;
      }
    });
    this.isloading=false;
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.loadLeads();
  }

  approveLead(id: number): void {
    const confirmed = confirm('Are you sure you want to approve this lead?');
    if (!confirmed) {
      return;
    }

    this.leadService.approveLead(id).subscribe({
      next: () => {
        this.toastService.success('Lead approved successfully');
        this.loadLeads();
      },
      error: (err) => {
        console.error(err);
        this.toastService.error('Failed to approve lead');
      }
    });
  }

  rejectLead(id: number): void {
    const reason = prompt('Enter rejection reason');
    if (!reason) {
      return;
    }

    const confirmed = confirm('Are you sure you want to reject this lead permanently?');
    if (!confirmed) {
      return;
    }

    this.leadService.rejectLead(id, { response: reason }).subscribe({
      next: () => {
        this.toastService.success('Lead rejected');
        this.loadLeads();
      },
      error: (err) => {
        console.error(err);
        this.toastService.error('Failed to reject lead');
      }
    });
  }
}