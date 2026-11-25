import { Routes } from '@angular/router';
import { Component } from '@angular/core';
import { Login } from './features/auth/login/login';

@Component({
  selector: 'app-admin-placeholder',
  standalone: true,
  template: '<h2>Trang quản trị Admin</h2><p>Đăng nhập thành công với quyền ADMIN.</p>'
})
class AdminPlaceholder {}

@Component({
  selector: 'app-teacher-placeholder',
  standalone: true,
  template: '<h2>Trang giảng viên</h2><p>Đăng nhập thành công với quyền TEACHER.</p>'
})
class TeacherPlaceholder {}

@Component({
  selector: 'app-student-placeholder',
  standalone: true,
  template: '<h2>Trang sinh viên</h2><p>Đăng nhập thành công với quyền STUDENT.</p>'
})
class StudentPlaceholder {}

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
    component: AdminPlaceholder
  },
  {
    path: 'teacher',
    component: TeacherPlaceholder
  },
  {
    path: 'student',
    component: StudentPlaceholder
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
