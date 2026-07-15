import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { OpportunityService } from '../../../core/services/opportunity.service';
import { Opportunity } from '../../../shared/models/opportunity/opportunity.model';

@Component({
  selector: 'app-opportunity-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './opportunity-list.html',
  styleUrl: './opportunity-list.scss'
})
export class OpportunityListComponent implements OnInit {
  private opportunityService = inject(OpportunityService);

  allOpportunities: Opportunity[] = [];
  pagedOpportunities: Opportunity[] = [];

  currentPage = 1;
  pageSize = 5;
  totalPages = 1;
  pageNumbers: number[] = [];

  ngOnInit(): void {
    this.loadOpportunities();
  }

  isloading = false;

  loadOpportunities(): void {
    this.isloading = true;
    this.opportunityService.getAll().subscribe({
      next: (data) => {
        this.allOpportunities = data;
        this.currentPage = 1;
        this.updatePagedOpportunities();
      },
      error: (err) => {
        console.error(err);
        this.isloading= false;
      }
    });
    this.isloading= false;
  }

  updatePagedOpportunities(): void {
    this.totalPages = Math.ceil(this.allOpportunities.length / this.pageSize);
    this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);

    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedOpportunities = this.allOpportunities.slice(startIndex, endIndex);
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.updatePagedOpportunities();
  }
}