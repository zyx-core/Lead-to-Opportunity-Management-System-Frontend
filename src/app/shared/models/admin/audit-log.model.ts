export interface AuditLog {

    entityType: string;

    entityId: number;

    action: string;

    fromStatus: string;

    toStatus: string;

    comment: string;

    actorName: string;

    timestamp: string;

}