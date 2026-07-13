import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { ManagerDashboard } from '../../shared/models/dashboard/manager-dashboard';


@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/dashboard`;

  getManagerDashboard(): Observable<ManagerDashboard> {

    return this.http.get<ManagerDashboard>(
      `${this.apiUrl}/manager`
    );

  }

}