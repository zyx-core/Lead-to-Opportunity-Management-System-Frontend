import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { EmployeeDashboard } from '../../shared/models/dashboard/employee-dashboard.model';


@Injectable({
    providedIn:'root'
})
export class DashboardService{
   private http = inject(HttpClient);

   private apiUrl =
`${environment.apiUrl}/dashboard`;

getEmployeeDashboard()
:Observable<EmployeeDashboard>{

    return this.http.get<EmployeeDashboard>(
        `${this.apiUrl}/employee`
    );

}
}