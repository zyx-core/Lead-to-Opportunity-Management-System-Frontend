import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';


import { Login } from './features/auth/login/login';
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
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard';
import { UserListComponent } from './features/admin/users/user-list/user-list';
import { CreateUserComponent } from './features/admin/users/create-user/create-user';
import { EditUserComponent } from './features/admin/users/edit-user/edit-user';
import { AuditLogComponent } from './features/audit/audit-log/audit-log';
;

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login
  },

  {
    path: 'employee/dashboard',
    component: EmployeeDashboardComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Employee' }
  },
  {
    path: 'employee/leads',
    component: MyLeadsComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Employee' }
  },
  {
    path: 'employee/leads/create',
    component: CreateLeadComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Employee' }
  },
  {
    path: 'employee/leads/view/:id',
    component: ViewLeadComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Employee' }
  },
  {
    path: 'employee/leads/edit/:id',
    component: EditLeadComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Employee' }
  },
  {
    path: 'employee/leads/submit/:id',
    component: SubmitLeadComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Employee' }
  },

  
  {
    path: 'manager/dashboard',
    component: ManagerDashboardComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Manager' }
  },
  {
    path: 'manager/leads',
    component: ManagerLeadsComponent,
    canActivate: [authGuard, roleGuard],
    data: { role: 'Manager' }
  },

  {
    path:'manager/leads/view/:id',
    component:ViewLead,
    canActivate:[authGuard,roleGuard],
    data:{
        role:'Manager'
    }
},


  

  {
    path:'manager/opportunities/:id',
    component: ViewOpportunityComponent,
    canActivate:[authGuard,roleGuard],
    data:{
        role:'Manager'
    }
},
{
    path:'admin/users',
    component:UserListComponent,
    canActivate:[authGuard,roleGuard],
    data:{
        role:'Admin'
    }
},
{
    path: 'manager/opportunities',
    component: OpportunityListComponent,
    canActivate: [authGuard, roleGuard],
    data: {
        role: 'Manager'
    }
},
{
    path:'admin/dashboard',
    component:AdminDashboardComponent,
    canActivate:[authGuard,roleGuard],
    data:{
        role:'Admin'
    }
},
{
    path:'admin/users/create',
    component:CreateUserComponent,
    canActivate:[authGuard,roleGuard],
    data:{
        role:'Admin'
    }
},
{
    path:'admin/users/edit/:id',
    component:EditUserComponent,
    canActivate:[authGuard,roleGuard],
    data:{
        role:'Admin'
    }
},
{
    path:'audit/:entityType/:entityId',
    component:AuditLogComponent,
    canActivate:[authGuard],
},
 
  {
    path: '**',
    redirectTo: 'login'
  }
];