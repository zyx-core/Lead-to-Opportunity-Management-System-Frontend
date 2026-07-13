import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ManagerLeadService } from '../../../core/services/manager-lead.service';

import { ManagerLead } from '../../../shared/models/leads/manager-lead.model';
import { RouterModule } from '@angular/router';

@Component({
    selector:'app-manager-leads',
    standalone:true,
    imports:[
        CommonModule,
        RouterModule
    ],
    templateUrl:'./manager-leads.html',
    styleUrl:'./manager-leads.scss'
})
export class ManagerLeadsComponent
implements OnInit{

    private leadService =
        inject(ManagerLeadService);

    leads:ManagerLead[]=[];

    ngOnInit():void{

        this.loadLeads();

    }

    loadLeads():void{

        this.leadService
            .getAssignedLeads()
            .subscribe({

                next:(data)=>{

                    this.leads=data;

                },

                error:(err)=>{

                    console.error(err);

                }

            });

    }
    approveLead(id: number): void {

  this.leadService
    .approveLead(id)
    .subscribe({

      next: () => {

        alert('Lead approved successfully.');

        this.loadLeads();

      },

      error: (err) => {

        console.error(err);

      }

    });

}rejectLead(id: number): void {

  const reason = prompt('Enter rejection reason');

  if (!reason) {
    return;
  }

  this.leadService
    .rejectLead(id, {
      response: reason
    })
    .subscribe({

      next: () => {

        alert('Lead rejected.');

        this.loadLeads();

      },

      error: (err) => {

        console.error(err);

      }

    });

}

}