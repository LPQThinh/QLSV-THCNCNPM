
import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Overview } from './features/dashboard/overview/overview';
import { StudentList } from './features/students/student-list/student-list';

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
    path: 'admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'overview',
        pathMatch: 'full'
      },
      {
        path: 'overview',
        component: Overview
      },
      {
        path: 'students',
        component: StudentList
      }
    ]
  },
  {
    path: 'teacher',
    loadComponent: () =>
      import('./features/dashboard/overview/overview').then(m => m.Overview)
  },
  {
    path: 'student',
    loadComponent: () =>
      import('./features/dashboard/overview/overview').then(m => m.Overview)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
