import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LeadService } from '../../../core/services/lead';
import { UserService } from '../../../core/services/user';
import { Manager } from '../../../shared/models/users/user'; 
import { Lead } from '../../../shared/models/leads/lead.model';

@Component({
  selector: 'app-submit-lead',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './submit-lead.html',
  styleUrl: './submit-lead.scss'
})
export class SubmitLeadComponent implements OnInit {
  // Injecting required core and routing services
  private fb = inject(FormBuilder);
  private leadService = inject(LeadService);
  private userService = inject(UserService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Array to hold the list of managers for the dropdown selector
  managers: Manager[] = [];

  // Reactive form setup with initial numeric selection control
  managerForm = this.fb.group({
    managerId: [0, [Validators.required, Validators.min(1)]] // Min validation ensures a valid manager option is picked
  });

  

  // Fetch managers on initialization
  ngOnInit(): void {
    
    this.loadManagers();
  }
  isloading = false;

  

  // Retrieve manager collection to build out the selection UI
  loadManagers(): void {
    this.isloading = true;
    console.log("loading manager");
    this.userService.getManagers().subscribe({
      
      next: (data) => {
        this.managers = data;
      },
      error: (err: any) => {
        console.error('Failed to load managers lists:', err);
        this.isloading=false;
      }
    });
    this.isloading=false;
  }

  // Dispatch the submission request payload to the API
  submitLead(): void {
    if (this.managerForm.invalid) {
      this.managerForm.markAllAsTouched();
      console.log("submitlead 1");
      return;
    }

    // Extract entity context parameters
    const leadId = Number(this.route.snapshot.paramMap.get('id'));
    const request = {
      managerId: Number(this.managerForm.value.managerId)
      
    };

    // Forward request payload stream to transition state in backend workflow
    this.leadService.submitLead(leadId, request).subscribe({
      next: () => {
        this.router.navigate(['/employee/leads']);
        console.log(request);
        console.log("submit lead request payload");
      },
      error: (err: any) => {
        console.error('Failed to submit lead to manager:', err);
      }
    });
  }

 
}