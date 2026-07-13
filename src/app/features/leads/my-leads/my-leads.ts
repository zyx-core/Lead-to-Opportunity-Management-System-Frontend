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

    ngOnInit(): void {

        this.loadLeads();

    }

    loadLeads(): void {

        this.leadService
            .getMyLeads()
            .subscribe({

                next: data => {

                    this.leads = data;

                },

                error: err => {

                    console.error(err);

                }

            });

    }
    deleteLead(id: number): void {

    const confirmed = confirm(
        'Are you sure you want to delete this lead?'
    );

    if (!confirmed) {

        return;

    }

    this.leadService
        .deleteLead(id)
        .subscribe({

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