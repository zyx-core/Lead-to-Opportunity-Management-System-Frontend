import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { AuditService } from '../../../core/services/audit.service';
import { AuditLog } from '../../../shared/models/admin/audit-log.model'; 

@Component({
    selector: 'app-audit-log',
    standalone: true,
    imports: [
        CommonModule
    ],
    templateUrl: './audit-log.html',
    styleUrl: './audit-log.scss'
})
export class AuditLogComponent implements OnInit {

    private route = inject(ActivatedRoute);

    private auditService = inject(AuditService);

    logs: AuditLog[] = [];

    entityType!: string;

    entityId!: number;

    ngOnInit(): void {

        this.entityType =
            this.route.snapshot.paramMap.get('entityType')!;

        this.entityId =
            Number(
                this.route.snapshot.paramMap.get('entityId')
            );

        this.loadAuditLogs();

    }

    loadAuditLogs(): void {

        this.auditService
            .getAuditLogs(
                this.entityType,
                this.entityId
            )
            .subscribe({

                next: data => {

                    this.logs = data;

                },

                error: err => {

                    console.error(err);

                }

            });

    }

}