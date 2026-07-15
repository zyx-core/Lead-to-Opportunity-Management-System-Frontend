import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

import { AuditService } from '../../../core/services/audit.service';
import { AuditLog } from '../../../shared/models/admin/audit-log.model';

@Component({
  selector: 'app-audit-log',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './audit-log.html',
  styleUrl: './audit-log.scss'
})
export class AuditLogComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private auditService = inject(AuditService);

  allLogs: AuditLog[] = [];
  pagedLogs: AuditLog[] = [];

  currentPage = 1;
  pageSize = 5;
  totalPages = 1;
  pageNumbers: number[] = [];

  entityType!: string;
  entityId!: number;

  ngOnInit(): void {
    this.entityType = this.route.snapshot.paramMap.get('entityType')!;
    this.entityId = Number(this.route.snapshot.paramMap.get('entityId'));
    this.loadAuditLogs();
  }
isloading = false;
  loadAuditLogs(): void {
    this.isloading = true;
    this.auditService.getAuditLogs(this.entityType, this.entityId).subscribe({
      next: (data) => {
        this.allLogs = data;
        this.currentPage = 1;
        this.updatePagedLogs();
      },
      error: (err) => {
        console.error(err);
        this.isloading=false;
      }
    });
    this.isloading=false;
  }

  updatePagedLogs(): void {
    this.totalPages = Math.ceil(this.allLogs.length / this.pageSize);
    this.pageNumbers = Array.from({ length: this.totalPages }, (_, i) => i + 1);

    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedLogs = this.allLogs.slice(startIndex, endIndex);
  }

  setPage(page: number): void {
    if (page < 1 || page > this.totalPages) {
      return;
    }
    this.currentPage = page;
    this.updatePagedLogs();
  }

  goBack(): void {
    window.history.back();
  }
}