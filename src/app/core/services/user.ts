import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { Manager } from '../../shared/models/users/user'; 

@Injectable({
  providedIn: 'root'
})
export class UserService {

    private http = inject(HttpClient);

    private apiUrl =
`${environment.apiUrl}/users`;

    getManagers(): Observable<Manager[]> {

        return this.http.get<Manager[]>(
            `${this.apiUrl}/managers`
        );

    }

}