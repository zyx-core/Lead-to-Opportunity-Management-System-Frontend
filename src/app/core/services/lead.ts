import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { Lead } from '../../shared/models/leads/lead.model';
import { CreateLeadRequest } from '../../shared/models/leads/create-lead-request.model';
import { UpdateLeadRequest } from '../../shared/models/leads/update-lead-request.model';
import { SubmitLeadRequest } from '../../shared/models/leads/submit-lead-request.model';

@Injectable({
  providedIn: 'root'
})
export class LeadService {
  private http = inject(HttpClient);
  private apiUrl =
`${environment.apiUrl}/leads`;

getMyLeads(): Observable<Lead[]> {

    return this.http.get<Lead[]>(this.apiUrl);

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