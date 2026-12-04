
import {
  CommonModule
} from '@angular/common';

import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  HttpClient,
  HttpHeaders,
  HttpParams
} from '@angular/common/http';

import { finalize } from 'rxjs';

interface Student {
  id: number;
  student_code: string;
  user_id: number | null;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  date_of_birth: string | null;
  gender: string;
  address: string | null;
  enrollment_date: string | null;
  status: string;
  class_id: number;
  class_code: string;
  class_name: string;
  faculty_id: number;
  faculty_name: string;
}

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

  private apiUrl = 'http://localhost:5000/api/students';

  students: Student[] = [];
  classes: any[] = [];
  faculties: any[] = [];

  keyword = '';
  facultyId = '';
  classId = '';

  page = 1;
  limit = 10;
  total = 0;
  totalPages = 0;

  loading = false;
  showForm = false;
  showDetail = false;

  editingId: number | null = null;
  selectedStudent: Student | null = null;

  errorMessage = '';

  form: any = this.emptyForm();

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFilters();
    this.loadStudents();
  }

  private updateView(): void {
    this.cdr.detectChanges();
  }

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`
    });
  }

  private emptyForm(): any {
    return {
      student_code: '',
      full_name: '',
      email: '',
      phone: '',
      password: '',
      class_id: '',
      date_of_birth: '',
      gender: 'OTHER',
      address: '',
      enrollment_date: '',
      status: 'ACTIVE'
    };
  }

  loadFilters(): void {

    this.http.get<any>(`${this.apiUrl}/classes`, {
      headers: this.headers()
    }).subscribe({
      next: res => {
        this.classes = res.data || [];
        this.updateView();
      },

      error: err => {
        console.error('Lỗi tải danh sách lớp:', err);
        this.updateView();
      }
    });

    this.http.get<any>(`${this.apiUrl}/faculties`, {
      headers: this.headers()
    }).subscribe({
      next: res => {
        this.faculties = res.data || [];
        this.updateView();
      },

      error: err => {
        console.error('Lỗi tải danh sách khoa:', err);
        this.updateView();
      }
    });
  }

  loadStudents(): void {

    this.loading = true;
    this.errorMessage = '';

    this.updateView();

    let params = new HttpParams()
      .set('page', this.page)
      .set('limit', this.limit);

    if (this.keyword.trim()) {
      params = params.set('keyword', this.keyword.trim());
    }

    if (this.facultyId) {
      params = params.set('facultyId', this.facultyId);
    }

    if (this.classId) {
      params = params.set('classId', this.classId);
    }

    this.http.get<any>(this.apiUrl, {
      headers: this.headers(),
      params
    })
    .pipe(
      finalize(() => {
        this.loading = false;
        this.updateView();
      })
    )
    .subscribe({
      next: res => {
        this.students = res.data || [];

        this.total = res.pagination?.total || 0;
        this.totalPages = res.pagination?.totalPages || 0;

        this.updateView();
      },

      error: err => {
        console.error('Lỗi tải danh sách sinh viên:', err);

        this.errorMessage =
          err.error?.message ||
          'Không thể tải danh sách sinh viên.';

        this.updateView();
      }
    });
  }

  search(): void {
    this.page = 1;
    this.loadStudents();
  }

  resetFilters(): void {
    this.keyword = '';
    this.facultyId = '';
    this.classId = '';
    this.page = 1;

    this.loadStudents();
  }

  changeFaculty(): void {
    this.classId = '';
    this.page = 1;

    this.loadStudents();
  }

  changeClass(): void {
    this.page = 1;
    this.loadStudents();
  }

  changePage(value: number): void {
    if (value < 1 || value > this.totalPages) {
      return;
    }

    this.page = value;
    this.loadStudents();
  }

  openAddForm(): void {
    this.editingId = null;
    this.form = this.emptyForm();

    this.showForm = true;
    this.errorMessage = '';

    this.updateView();
  }

  openEditForm(student: Student): void {

    this.editingId = student.id;

    this.form = {
      student_code: student.student_code,
      full_name: student.full_name || '',
      email: student.email || '',
      phone: student.phone || '',
      password: '',
      class_id: String(student.class_id),
      date_of_birth: this.formatDate(student.date_of_birth),
      gender: student.gender || 'OTHER',
      address: student.address || '',
      enrollment_date: this.formatDate(student.enrollment_date),
      status: student.status || 'ACTIVE'
    };

    this.showForm = true;
    this.errorMessage = '';

    this.updateView();
  }

  saveStudent(): void {

    if (
      !this.form.student_code.trim() ||
      !this.form.full_name.trim() ||
      !this.form.class_id
    ) {
      alert('Vui lòng nhập mã sinh viên, họ tên và chọn lớp.');
      return;
    }

    if (!this.editingId && !this.form.password) {
      alert('Vui lòng nhập mật khẩu ban đầu cho sinh viên.');
      return;
    }

    if (!this.editingId && this.form.password.length < 6) {
      alert('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    const payload: any = {
      ...this.form,
      class_id: Number(this.form.class_id)
    };

    if (this.editingId) {
      delete payload.password;
    }

    const request = this.editingId
      ? this.http.put(
          `${this.apiUrl}/${this.editingId}`,
          payload,
          { headers: this.headers() }
        )
      : this.http.post(
          this.apiUrl,
          payload,
          { headers: this.headers() }
        );

    request
      .pipe(
        finalize(() => {
          this.updateView();
        })
      )
      .subscribe({
        next: () => {

          const isEditing = this.editingId !== null;

          alert(
            isEditing
              ? 'Cập nhật sinh viên thành công!'
              : 'Thêm sinh viên thành công!'
          );

          this.showForm = false;
          this.editingId = null;

          this.loadStudents();
          this.updateView();
        },

        error: err => {
          console.error('Lỗi lưu sinh viên:', err);

          alert(
            err.error?.message ||
            'Không thể lưu thông tin sinh viên.'
          );

          this.updateView();
        }
      });
  }

  viewStudent(student: Student): void {
    this.selectedStudent = student;
    this.showDetail = true;

    this.updateView();
  }

  deleteStudent(student: Student): void {

    if (
      !confirm(
        `Bạn có chắc muốn xóa sinh viên ${student.student_code}?`
      )
    ) {
      return;
    }

    this.http.delete(`${this.apiUrl}/${student.id}`, {
      headers: this.headers()
    })
    .pipe(
      finalize(() => {
        this.updateView();
      })
    )
    .subscribe({
      next: () => {

        alert('Xóa sinh viên thành công!');

        if (this.students.length === 1 && this.page > 1) {
          this.page--;
        }

        this.loadStudents();
        this.updateView();
      },

      error: err => {
        console.error('Lỗi xóa sinh viên:', err);

        alert(
          err.error?.message ||
          'Không thể xóa sinh viên.'
        );

        this.updateView();
      }
    });
  }

  get filteredClasses(): any[] {

    if (!this.facultyId) {
      return this.classes;
    }

    return this.classes.filter(
      item =>
        String(item.faculty_id) === String(this.facultyId)
    );
  }

  formatDate(value: string | null): string {
    if (!value) {
      return '';
    }

    return String(value).substring(0, 10);
  }

  genderLabel(value: string): string {

    if (value === 'MALE') {
      return 'Nam';
    }

    if (value === 'FEMALE') {
      return 'Nữ';
    }

    return 'Khác';
  }

  statusLabel(value: string): string {
    return value || 'Chưa xác định';
  }
}
