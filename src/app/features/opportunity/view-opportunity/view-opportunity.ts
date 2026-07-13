import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { OpportunityService } from '../../../core/services/opportunity.service';
import { Opportunity } from '../../../shared/models/opportunity/opportunity.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-view-opportunity',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        ReactiveFormsModule
    ],
    templateUrl: './view-opportunity.html',
    styleUrl: './view-opportunity.scss'
})
export class ViewOpportunityComponent implements OnInit {

    private route = inject(ActivatedRoute);

    private opportunityService = inject(OpportunityService);

    private fb = inject(FormBuilder);

    private router = inject(Router);

    opportunity?: Opportunity;

    stageForm = this.fb.group({

    stage: ['', Validators.required]
    

    });

    ngOnInit(): void {

        const id = Number(
            this.route.snapshot.paramMap.get('id')
        );

        this.opportunityService
            .getById(id)
            .subscribe({

                next: (data) => {

                   
                    this.opportunity = data;

                    this.stageForm.patchValue({

                    stage: data.stage


                });

                },

                error: (err) => {

                    console.error(err);

                }

            });

    }
    updateStage(): void {

    if (this.stageForm.invalid || !this.opportunity) {

        return;

    }

    this.opportunityService
        .updateStage(
            this.opportunity.id,
            {
                stage: this.stageForm.value.stage!
            }
        )
        .subscribe({

            next: () => {

                alert('Stage updated successfully.');

                this.router.navigate([
                    '/manager/opportunities'
                ]);

            },

            error: (err) => {

                console.error(err);

            }

        });

}
markWon(): void {

    if (!this.opportunity) {

        return;

    }

    this.opportunityService
        .markWon(this.opportunity.id)
        .subscribe({

            next: () => {

                alert('Opportunity marked as Won.');

                this.router.navigate([
                    '/manager/opportunities'
                ]);

            },

            error: err => {

                console.error(err);

            }

        });

}markLost(): void {

    if (!this.opportunity) {

        return;

    }

    this.opportunityService
        .markLost(this.opportunity.id)
        .subscribe({

            next: () => {

                alert('Opportunity marked as Lost.');

                this.router.navigate([
                    '/manager/opportunities'
                ]);

            },

            error: err => {

                console.error(err);

            }

        });

}
}