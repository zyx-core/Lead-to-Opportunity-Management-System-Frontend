import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AdminService } from '../../../../core/services/admin.service';
import { User } from '../../../../shared/models/admin/user.model';

@Component({
    selector: 'app-user-list',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule
    ],
    templateUrl: './user-list.html',
    styleUrl: './user-list.scss'
})
export class UserListComponent implements OnInit {

    private adminService = inject(AdminService);

    users: User[] = [];

    ngOnInit(): void {

        this.loadUsers();

    }

    loadUsers(): void {

        this.adminService
            .getUsers()
            .subscribe({

                next: data => {

                    this.users = data;

                },

                error: err => {

                    console.error(err);

                }

            });

    }

}