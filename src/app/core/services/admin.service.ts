import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PagedResult } from '../../shared/models/pagination/paged-result.model';
import { Pipeline } from '../../shared/models/admin/pipeline.model';
import { User } from '../../shared/models/admin/user.model';
import { CreateUserRequest } from '../../shared/models/admin/create-user-request.model';
import { UpdateUserRequest } from '../../shared/models/admin/update-user-request.model';
import { AssignManagerRequest } from '../../shared/models/admin/assign-manager-request.model';
import { ManagerWorkload } from '../../shared/models/dashboard/manager-workload.model';

@Injectable({
    providedIn: 'root'
})
export class AdminService {

    private http = inject(HttpClient);

    private apiUrl = `${environment.apiUrl}/admin`;

    getPipeline(pageNumber: number = 1, pageSize: number = 5): Observable<PagedResult<Pipeline>> {
        let params = new HttpParams()
            .set('pageNumber', pageNumber.toString())
            .set('pageSize', pageSize.toString());

        return this.http.get<PagedResult<Pipeline>>(
            `${this.apiUrl}/pipeline`,
            { params }
        );
    }

    getUsers(pageNumber: number = 1, pageSize: number = 5): Observable<PagedResult<User>> {
        let params = new HttpParams()
            .set('pageNumber', pageNumber.toString())
            .set('pageSize', pageSize.toString());

        return this.http.get<PagedResult<User>>(
            `${this.apiUrl}/users`,
            { params }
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
    request: AssignManagerRequest
): Observable<void> {

    return this.http.put<void>(
        `${this.apiUrl}/dashboard/assign/manager`,
        request
    );

}

getManagerWorkload(): Observable<ManagerWorkload[]> {

    return this.http.get<ManagerWorkload[]>(
        `${environment.apiUrl}/dashboard/manager-workload`
    );

}
}