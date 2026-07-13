import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AuditLog } from '../../shared/models/admin/audit-log.model'; 

@Injectable({
    providedIn: 'root'
})
export class AuditService {

    private http = inject(HttpClient);

    private apiUrl = `${environment.apiUrl}/audit`;

    getAuditLogs(
        entityType: string,
        entityId: number
    ): Observable<AuditLog[]> {

        return this.http.get<AuditLog[]>(
            `${this.apiUrl}/${entityType}/${entityId}`
        );

    }

}