export interface Lead {

    id: number;

    companyName: string;

    contactName: string;

    email: string;

    phone: string;

    requirement: string;

    estimatedValue: number;

    source: string;

    region: string;

    status: string;

    assignedManagerName?: string;

    managerComment?: string;

}