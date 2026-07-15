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

  pagedUsers: User[] = [];

  currentPage = 1;
  pageSize = 5;
  totalCount = 0;
  totalPages = 1;
  pageNumbers: number[] = [];

  ngOnInit(): void {
    this.loadUsers();
  }
isloading = false;
  loadUsers(): void {
    this.isloading = true;
    this.adminService.getUsers(this.currentPage, this.pageSize).subscribe({
      next: (data) => {
        this.pagedUsers = data.items;
        this.totalCount = data.totalCount;
        this.totalPages = Math.ceil(this.totalCount / this.pageSize);
        this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);
      },
      error: (err) => {
        console.error(err);
        this.isloading= false;
      }
    });
    this.isloading = false;
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.loadUsers();
  }
  
  min(a: number, b: number): number {
    return Math.min(a, b);
  }
}