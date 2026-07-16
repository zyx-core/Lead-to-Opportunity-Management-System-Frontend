import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { LeadService } from '../../../core/services/lead';
import { Lead } from '../../../shared/models/leads/lead.model';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-lead',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
   
    ReactiveFormsModule,
    
  ],
  templateUrl: './view-lead.html',
  styleUrl: './view-lead.scss'
})
export class ViewLeadComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private leadService = inject(LeadService);

  lead?: Lead;
isloading = false;
  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );
    
    this.isloading = true;
    this.leadService
      .getLead(id)
      .subscribe({

        next: (data) => {

          this.lead = data;

          console.log(this.lead);

        },

        error: (err) => {

          console.error(err);
          this.isloading = false;

        }

      });
      this.isloading = false;

  }

}