import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Opportunity } from '../../shared/models/opportunity/opportunity.model';
import { UpdateStageRequest } from '../../shared/models/opportunity/update-stage-request.model';

@Injectable({
    providedIn: 'root'
})
export class OpportunityService {

    private http = inject(HttpClient);

    private apiUrl = `${environment.apiUrl}/opportunities`;

    getAll(): Observable<Opportunity[]> {

        return this.http.get<Opportunity[]>(
            this.apiUrl
        );

    }

    getById(id: number): Observable<Opportunity> {

        return this.http.get<Opportunity>(
            `${this.apiUrl}/${id}`
        );

    }
    updateStage(
    id: number,
    request: UpdateStageRequest
): Observable<void> {

    return this.http.put<void>(
        `${this.apiUrl}/${id}/stage`,
        request
    );

}
markWon(id: number): Observable<void> {

    return this.http.post<void>(
        `${this.apiUrl}/${id}/won`,
        {}
    );

}

markLost(id: number): Observable<void> {

    return this.http.post<void>(
        `${this.apiUrl}/${id}/lost`,
        {}
    );

}

getMyOpportunities(): Observable<Opportunity[]> {

    return this.http.get<Opportunity[]>(
        `${this.apiUrl}/my`
    );

}

}