import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { OpportunityService } from '../../../core/services/opportunity.service';
import { Opportunity } from '../../../shared/models/opportunity/opportunity.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastService } from '../../../core/services/toast.service';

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
    private toastService = inject(ToastService);

    opportunity?: Opportunity;
    isLoading = false;

    stageForm = this.fb.group({
        stage: ['', Validators.required]
    });

    ngOnInit(): void {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.loadOpportunity(id);
    }
    isloading = false;
    loadOpportunity(id: number): void {
        this.isloading=true;
        this.opportunityService.getById(id).subscribe({
            next: (data) => {
                this.opportunity = data;
                this.stageForm.patchValue({
                    stage: data.stage
                });
            },
            error: (err) => {
                console.error(err);
                this.toastService.error('Failed to load opportunity details');
                this.isloading=false;
            }
        }); this.isloading= false;
    }

    updateStage(): void {
        if (this.stageForm.invalid || !this.opportunity) {
            return;
        }
        const confirmed = confirm('Are you sure you want to change the opportunity stage?');
        if (!confirmed) {
            return;
        }

        this.isLoading = true;
        this.opportunityService.updateStage(
            this.opportunity.id,
            { stage: this.stageForm.value.stage! }
        ).subscribe({
            next: () => {
                this.isLoading = false;
                this.toastService.success('Stage updated successfully');
                this.router.navigate(['/manager/opportunities']);
            },
            error: (err) => {
                this.isLoading = false;
                console.error(err);
                this.toastService.error('Failed to update stage');
            }
        });
    }

    markWon(): void {
        if (!this.opportunity) {
            return;
        }
        const confirmed = confirm('Are you sure you want to mark this opportunity as WON?');
        if (!confirmed) {
            return;
        }

        this.isLoading = true;
        this.opportunityService.markWon(this.opportunity.id).subscribe({
            next: () => {
                this.isLoading = false;
                this.toastService.success('Opportunity marked as Won');
                this.router.navigate(['/manager/opportunities']);
            },
            error: (err) => {
                this.isLoading = false;
                console.error(err);
                this.toastService.error('Failed to mark opportunity as Won');
            }
        });
    }

    markLost(): void {
        if (!this.opportunity) {
            return;
        }
        const confirmed = confirm('Are you sure you want to mark this opportunity as LOST?');
        if (!confirmed) {
            return;
        }

        this.isLoading = true;
        this.opportunityService.markLost(this.opportunity.id).subscribe({
            next: () => {
                this.isLoading = false;
                this.toastService.success('Opportunity marked as Lost');
                this.router.navigate(['/manager/opportunities']);
            },
            error: (err) => {
                this.isLoading = false;
                console.error(err);
                this.toastService.error('Failed to mark opportunity as Lost');
            }
        });
    }
}