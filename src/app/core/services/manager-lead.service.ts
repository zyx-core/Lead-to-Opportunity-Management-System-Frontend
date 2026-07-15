import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { ManagerLead } from '../../shared/models/leads/manager-lead.model';
import { RejectLeadRequest } from '../../shared/models/leads/reject-lead-request.model';
import { RequestedModificationRequest } from '../../shared/models/leads/requested-modification-request.model';
import { PagedResult } from '../../shared/models/pagination/paged-result.model';

@Injectable({
    providedIn: 'root'
})
export class ManagerLeadService {

    private http = inject(HttpClient);

    private apiUrl =
`${environment.apiUrl}/manager`;

    getAssignedLeads(pageNumber: number = 1, pageSize: number = 5): Observable<PagedResult<ManagerLead>> {
        let params = new HttpParams()
            .set('pageNumber', pageNumber.toString())
            .set('pageSize', pageSize.toString());

        return this.http.get<PagedResult<ManagerLead>>(
            `${this.apiUrl}/leads`,
            { params }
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