export interface OpportunityStageCount {
    stage: string;
    count: number;
}

export interface ManagerDashboard {

    pendingReviews: number;

    approvedLeads: number;

    rejectedLeads: number;

    modificationRequested: number;

    openOpportunities: number;

    wonDeals: number;

    lostDeals: number;

    totalSubmitted: number;

    convertedLeads: number;

    totalPipelineValue: number;

    opportunitiesByStage: OpportunityStageCount[];

}