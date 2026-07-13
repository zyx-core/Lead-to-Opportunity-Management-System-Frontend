import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Pipeline } from '../../shared/models/admin/pipeline.model';
import { User } from '../../shared/models/admin/user.model';
import { CreateUserRequest } from '../../shared/models/admin/create-user-request.model';
import { UpdateUserRequest } from '../../shared/models/admin/update-user-request.model';
import { AssignManagerRequest } from '../../shared/models/admin/assign-manager-request.model';

@Injectable({
    providedIn: 'root'
})
export class AdminService {

    private http = inject(HttpClient);

    private apiUrl = `${environment.apiUrl}/admin`;

    getPipeline(): Observable<Pipeline[]> {

        return this.http.get<Pipeline[]>(
            `${this.apiUrl}/pipeline`
        );

    }
    getUsers(): Observable<User[]> {

    return this.http.get<User[]>(
        `${this.apiUrl}/users`
    );

    
}
createUser(
    request: CreateUserRequest
): Observable<void> {

    return this.http.post<void>(
        `${this.apiUrl}/users`,
        request
    );

}
getUserById(
    id: number
): Observable<User> {

    return this.http.get<User>(
        `${this.apiUrl}/users/${id}`
    );

}

updateUser(
    id: number,
    request: UpdateUserRequest
): Observable<void> {

    return this.http.put<void>(
        `${this.apiUrl}/users/${id}`,
        request
    );

}

assignManager(
    leadId: number,
    request: AssignManagerRequest
): Observable<void> {

    return this.http.put<void>(
        `${this.apiUrl}/leads/${leadId}/assign-manager`,
        request
    );

}
}