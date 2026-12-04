
import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Overview } from './features/dashboard/overview/overview';
import { StudentList } from './features/students/student-list/student-list';
import { FacultyList } from './features/faculties/faculty-list';
import { ClassList } from './features/classes/class-list';
import { SubjectList } from './features/subjects/subject-list';
import { GradeList } from './features/grades/grade-list';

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
        path: 'grades',
        component: GradeList
      },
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
      },
      {
        path: 'faculties',
        component: FacultyList
      },
      {
        path: 'classes',
        component: ClassList
      },
      {
        path: 'subjects',
        component: SubjectList
      }
    ]
  },
  {
    path: 'teacher',
    loadComponent: () =>
      import('./features/dashboard/overview/overview')
        .then(m => m.Overview)
  },
  {
    path: 'student',
    loadComponent: () =>
      import('./features/dashboard/overview/overview')
        .then(m => m.Overview)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
