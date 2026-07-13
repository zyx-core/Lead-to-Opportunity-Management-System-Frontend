import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { ManagerLead } from '../../shared/models/leads/manager-lead.model';
import { RejectLeadRequest } from '../../shared/models/leads/reject-lead-request.model';
import { RequestedModificationRequest } from '../../shared/models/leads/requested-modification-request.model';

@Injectable({
    providedIn: 'root'
})
export class ManagerLeadService {

    private http = inject(HttpClient);

    private apiUrl =
`${environment.apiUrl}/manager`;

    getAssignedLeads()
        : Observable<ManagerLead[]> {

        return this.http.get<ManagerLead[]>(
            `${this.apiUrl}/leads`
        );

    }
    getLeadById(
    id:number
):Observable<ManagerLead>{

    return this.http.get<ManagerLead>(
        `${this.apiUrl}/leads/${id}`
    );

}approveLead(id: number): Observable<void> {

    return this.http.post<void>(
        `${this.apiUrl}/leads/${id}/approve`,
        {}
    );

}
rejectLead(
    id: number,
    request: RejectLeadRequest
): Observable<void> {

    return this.http.post<void>(
        `${this.apiUrl}/leads/${id}/reject`,
        request
    );

}
requestModification(
    id: number,
    request: RequestedModificationRequest
): Observable<void> {

    return this.http.post<void>(
        `${this.apiUrl}/leads/${id}/request-modification`,
        request
    );

}
}