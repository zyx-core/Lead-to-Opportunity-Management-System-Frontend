import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';


import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { MainLayout } from './layouts/main-layout/main-layout';
import { EmployeeDashboardComponent } from './features/dashboard/employee-dashboard/employee-dashboard';
import { MyLeadsComponent } from './features/leads/my-leads/my-leads';
import { CreateLeadComponent } from './features/leads/create-lead/create-lead';
import { EditLeadComponent } from './features/leads/edit-lead/edit-lead';
import { SubmitLeadComponent } from './features/leads/submit-lead/submit-lead';

import { ManagerDashboardComponent } from './features/manager/dashboard/dashboard';
import { ManagerLeadsComponent } from './features/manager/manager-leads/manager-leads';
import { ViewLeadComponent } from './features/leads/view-lead/view-lead';
import { ViewLead } from './features/manager/view-lead/view-lead';
import { OpportunityListComponent } from './features/opportunity/opportunity-list/opportunity-list';
import { ViewOpportunityComponent } from './features/opportunity/view-opportunity/view-opportunity';
import { MyOpportunitiesComponent } from './features/opportunity/my-opportunities/my-opportunities';
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard';
import { UserListComponent } from './features/admin/users/user-list/user-list';
import { CreateUserComponent } from './features/admin/users/create-user/create-user';
import { EditUserComponent } from './features/admin/users/edit-user/edit-user';
import { AuditLogComponent } from './features/audit/audit-log/audit-log';
import { AssignManagerComponent } from './features/admin/assign-manager/assign-manager';
import { loginGuardGuard } from './core/guards/login-guard-guard';


export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  
  },
  {
    path: 'login',
    component: Login,
   canActivate : [loginGuardGuard]
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'employee/dashboard',
        component: EmployeeDashboardComponent,
        canActivate: [roleGuard],
        data: { role: 'Employee' }
      },
      {
        path: 'employee/leads',
        component: MyLeadsComponent,
        canActivate: [roleGuard],
        data: { role: 'Employee' }
      },
      {
        path: 'employee/leads/create',
        component: CreateLeadComponent,
        canActivate: [roleGuard],
        data: { role: 'Employee' }
      },
      {
        path: 'employee/leads/view/:id',
        component: ViewLeadComponent,
        canActivate: [roleGuard],
        data: { role: 'Employee' }
      },
      {
        path: 'employee/leads/edit/:id',
        component: EditLeadComponent,
        canActivate: [roleGuard],
        data: { role: 'Employee' }
      },
      {
        path: 'employee/opportunities',
        component: MyOpportunitiesComponent,
        canActivate: [roleGuard],
        data: { role: 'Employee' }
      },
      {
        path: 'employee/leads/submit/:id',
        component: SubmitLeadComponent,
        canActivate: [roleGuard],
        data: { role: 'Employee' }
      },
      {
        path: 'manager/dashboard',
        component: ManagerDashboardComponent,
        canActivate: [roleGuard],
        data: { role: 'Manager' }
      },
      {
        path: 'manager/leads',
        component: ManagerLeadsComponent,
        canActivate: [roleGuard],
        data: { role: 'Manager' }
      },
      {
        path: 'manager/leads/view/:id',
        component: ViewLead,
        canActivate: [roleGuard],
        data: { role: 'Manager' }
      },
      {
        path: 'manager/opportunities/:id',
        component: ViewOpportunityComponent,
        canActivate: [roleGuard],
        data: { role: 'Manager' }
      },
      {
        path: 'admin/users',
        component: UserListComponent,
        canActivate: [roleGuard],
        data: { role: 'Admin' }
      },
      {
        path: 'manager/opportunities',
        component: OpportunityListComponent,
        canActivate: [roleGuard],
        data: { role: 'Manager' }
      },
      {
        path: 'admin/dashboard',
        component: AdminDashboardComponent,
        canActivate: [roleGuard],
        data: { role: 'Admin' }
      },
      {
        path: 'admin/dashboard/assign/manager',
        component:AssignManagerComponent,
        canActivate: [roleGuard],
        data: { role: 'Admin'}
      },
      {
        path: 'admin/users/create',
        component: CreateUserComponent,
        canActivate: [roleGuard],
        data: { role: 'Admin' }
      },
      {
        path: 'admin/users/edit/:id',
        component: EditUserComponent,
        canActivate: [roleGuard],
        data: { role: 'Admin' }
      },
      {
        path: 'audit/:entityType/:entityId',
        component: AuditLogComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];