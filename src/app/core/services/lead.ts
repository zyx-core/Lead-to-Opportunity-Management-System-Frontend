import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { Lead } from '../../shared/models/leads/lead.model';
import { CreateLeadRequest } from '../../shared/models/leads/create-lead-request.model';
import { UpdateLeadRequest } from '../../shared/models/leads/update-lead-request.model';
import { SubmitLeadRequest } from '../../shared/models/leads/submit-lead-request.model';
import { PagedResult } from '../../shared/models/pagination/paged-result.model';

@Injectable({
  providedIn: 'root'
})
export class LeadService {
  private http = inject(HttpClient);
  private apiUrl =
`${environment.apiUrl}/leads`;

getMyLeads(pageNumber: number = 1, pageSize: number = 5): Observable<PagedResult<Lead>> {
    let params = new HttpParams()
        .set('pageNumber', pageNumber.toString())
        .set('pageSize', pageSize.toString());

    return this.http.get<PagedResult<Lead>>(this.apiUrl, { params });
}
getLead(id:number):Observable<Lead>{

    return this.http.get<Lead>(
        `${this.apiUrl}/${id}`
    );

}
createLead(
    request:CreateLeadRequest
):Observable<Lead>{

    return this.http.post<Lead>(
        this.apiUrl,
        request
    );

}
updateLead(
    id:number,
    request:UpdateLeadRequest
):Observable<void>{

    return this.http.put<void>(
        `${this.apiUrl}/${id}`,
        request
    );

}
deleteLead(
    id:number
):Observable<void>{

    return this.http.delete<void>(
        `${this.apiUrl}/${id}`
    );

}
submitLead(
    id:number,
    request:SubmitLeadRequest
):Observable<void>{

    return this.http.post<void>(
        `${this.apiUrl}/${id}/submit`,
        request
    );

}
}