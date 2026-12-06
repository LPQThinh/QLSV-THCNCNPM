import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Overview } from './features/dashboard/overview/overview';
import { StudentList } from './features/students/student-list/student-list';
import { FacultyList } from './features/faculties/faculty-list';
import { ClassList } from './features/classes/class-list';
import { SubjectList } from './features/subjects/subject-list';
import { GradeList } from './features/grades/grade-list';

import {
  authGuard,
  roleGuard
} from './core/guards/auth.guard';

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
    canActivate: [
      authGuard,
      roleGuard(['ADMIN'])
    ],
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
      },
      {
        path: 'grades',
        component: GradeList
      }
    ]
  },
  {
    path: 'teacher',
    canActivate: [
      authGuard,
      roleGuard(['TEACHER'])
    ],
    children: [
      {
        path: '',
        redirectTo: 'grades',
        pathMatch: 'full'
      },
      {
        path: 'grades',
        component: GradeList
      }
    ]
  },
  {
    path: 'student',
    canActivate: [
      authGuard,
      roleGuard(['STUDENT'])
    ],
    children: [
      {
        path: '',
        redirectTo: 'grades',
        pathMatch: 'full'
      },
      {
        path: 'grades',
        component: GradeList
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
