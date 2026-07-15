import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { Lead } from '../../../shared/models/leads/lead.model';
import { LeadService } from '../../../core/services/lead';

@Component({
  selector: 'app-my-leads',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './my-leads.html',
  styleUrl: './my-leads.scss'
})
export class MyLeadsComponent implements OnInit {
  private leadService = inject(LeadService);

  leads: Lead[] = [];
  totalCount = 0;

  currentPage = 1;
  pageSize = 5;
  totalPages = 1;
  pageNumbers: number[] = [];

  isloading = false; 

  ngOnInit(): void {
    this.loadLeads();
  }

  

  loadLeads(): void {
    this.isloading = true;
    this.leadService.getMyLeads(this.currentPage, this.pageSize).subscribe({
      next: (data) => {
        this.leads = data.items;
        this.totalCount = data.totalCount;
        this.totalPages = data.totalPages;
        this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
        
      },
      
      error: (err) => {
        console.error(err);
        this.isloading = false;
      }
    }); 
   this.isloading = false;
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.loadLeads();
  }

  deleteLead(id: number): void {
    const confirmed = confirm('Are you sure you want to delete this lead?');
    if (!confirmed) {
      return;
    }

    this.leadService.deleteLead(id).subscribe({
      next: () => {
        this.loadLeads();
      },
      error: (err: any) => {
        console.error(err);
        alert('Unable to delete lead.');
      }
    });
  }
}