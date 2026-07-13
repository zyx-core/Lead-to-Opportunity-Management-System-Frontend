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

    opportunities: Opportunity[] = [];

    ngOnInit(): void {

        this.loadOpportunities();

    }

    loadOpportunities(): void {

        this.opportunityService
            .getAll()
            .subscribe({

                next: (data) => {

                    this.opportunities = data;

                },

                error: (err) => {

                    console.error(err);

                }

            });

    }

}