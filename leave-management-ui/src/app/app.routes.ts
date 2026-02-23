import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },

  // Auth routes (lazy loaded)
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register').then((m) => m.RegisterComponent),
  },
  // {
  //   path: 'forgot-password',
  //   loadComponent: () =>
  //     import('./features/auth/forgot-password/forgot-password').then(
  //       (m) => m.ForgotPasswordComponent,
  //     ),
  // },
  // {
  //   path: 'reset-password',
  //   loadComponent: () =>
  //     import('./features/auth/reset-password/reset-password').then(
  //       (m) => m.ResetPasswordComponent,
  //     ),
  // },

  // Employee routes
  {
    path: 'employee',
    // canActivate: [authGuard],
    data: { roles: ['Employee', 'Manager', 'admin'] },
    children: [
      {
        path: 'apply-leave',
        loadComponent: () =>
          import('./features/employee/apply-leave/apply-leave').then((m) => m.ApplyLeaveComponent),
      },
      {
        path: 'my-leaves',
        loadComponent: () =>
          import('./features/employee/my-leaves/my-leaves').then((m) => m.MyLeavesComponent),
      },
      {
        path: 'leaves/:id',
        loadComponent: () =>
          import('./features/employee/leave-details/leave-details').then(
            (m) => m.LeaveDetailsComponent,
          ),
      },
    ],
  },

  // Admin routes
  {
    path: 'admin',
    // canActivate: [authGuard],
    data: { roles: ['admin', 'Manager'] },
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/admin/dashboard/dashboard').then((m) => m.DashboardComponent),
      },
      {
        path: 'leaves',
        loadComponent: () =>
          import('./features/admin/all-leaves/all-leaves').then((m) => m.AllLeavesComponent),
      },
      {
        path: 'leaves/:id',
        loadComponent: () =>
          import('./features/admin/approve-leave/approve-leave').then(
            (m) => m.ApproveLeaveComponent,
          ),
      },
    ],
  },

  // Profile routes
  {
    path: 'profile',
    // canActivate: [authGuard],
    children: [
      {
        path: 'change-password',
        loadComponent: () =>
          import('./features/profile/change-password/change-password').then(
            (m) => m.ChangePasswordComponent,
          ),
      },
    ],
  },

  // Unauthorized page
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('./shared/components/unauthorized/unauthorized').then((m) => m.UnauthorizedComponent),
  },

  // Fallback route
  { path: '**', redirectTo: '/login' },
];
