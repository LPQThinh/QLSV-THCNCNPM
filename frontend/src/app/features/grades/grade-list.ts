
import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

interface Grade {
  id: number;
  student_id: number;
  student_code: string;
  full_name: string;
  subject_id: number;
  subject_code: string;
  subject_name: string;
  attendance_score: number | null;
  midterm_score: number | null;
  final_score: number | null;
  total_score?: number | null;
  remarks: string | null;
}

interface Student {
  id: number;
  student_code: string;
  full_name: string;
}

interface Subject {
  id: number;
  subject_code: string;
  subject_name: string;
}

@Component({
  selector: 'app-grade-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grade-list.html',
  styleUrl: './grade-list.css'
})
export class GradeList implements OnInit {
  private apiUrl = 'http://localhost:5000/api';

  grades: Grade[] = [];
  students: Student[] = [];
  subjects: Subject[] = [];

  keyword = '';
  subjectId = '';

  loading = false;
  showModal = false;
  showDetailModal = false;
  isEditing = false;

  role = '';

  selectedGrade: Grade | null = null;

  form: any = this.emptyForm();

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getRole();
    this.loadStudents();
    this.loadSubjects();
    this.loadGrades();
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  private getRole(): void {
    const userData =
      localStorage.getItem('user') ||
      localStorage.getItem('currentUser') ||
      localStorage.getItem('authUser');

    if (userData) {
      try {
        const user = JSON.parse(userData);

        this.role = String(
          user.role ||
          user.role_name ||
          user.user_role ||
          ''
        ).toUpperCase();

        if (this.role.includes('ADMIN')) {
          this.role = 'ADMIN';
        } else if (this.role.includes('TEACHER')) {
          this.role = 'TEACHER';
        } else if (this.role.includes('STUDENT')) {
          this.role = 'STUDENT';
        }
      } catch {
        this.role = '';
      }
    }

    if (!this.role) {
      const token = localStorage.getItem('token');

      if (token) {
        try {
          const payload = JSON.parse(
            atob(token.split('.')[1])
          );

          this.role = String(
            payload.role ||
            payload.role_name ||
            ''
          ).toUpperCase();
        } catch {
          this.role = '';
        }
      }
    }
  }

  get isAdmin(): boolean {
    return this.role === 'ADMIN';
  }

  private emptyForm(): any {
    return {
      student_id: '',
      subject_id: '',
      attendance_score: null,
      midterm_score: null,
      final_score: null,
      remarks: ''
    };
  }

  private getData(response: any, key: string): any[] {
    if (Array.isArray(response)) {
      return response;
    }

    if (Array.isArray(response?.data)) {
      return response.data;
    }

    if (Array.isArray(response?.[key])) {
      return response[key];
    }

    if (Array.isArray(response?.data?.[key])) {
      return response.data[key];
    }

    return [];
  }

  private getFullName(item: any): string {
    return (
      item?.full_name ||
      item?.student_full_name ||
      item?.student_name ||
      item?.user_full_name ||
      item?.fullname ||
      item?.name ||
      ''
    );
  }

  private normalizeGrades(data: any[]): Grade[] {
    return data.map((item: any) => {
      const student = this.students.find(
        s => Number(s.id) === Number(item.student_id)
      );

      return {
        ...item,
        full_name:
          this.getFullName(item) ||
          student?.full_name ||
          'Chưa có thông tin',
        student_code:
          item.student_code ||
          student?.student_code ||
          ''
      };
    });
  }

  loadGrades(): void {
    this.loading = true;

    let params = new HttpParams();

    if (this.keyword.trim()) {
      params = params.set('search', this.keyword.trim());
    }

    if (this.subjectId) {
      params = params.set('subject_id', this.subjectId);
    }

    this.http.get<any>(
      `${this.apiUrl}/grades`,
      {
        headers: this.getHeaders(),
        params
      }
    ).subscribe({
      next: (response) => {
        const data = this.getData(response, 'grades');
        this.grades = this.normalizeGrades(data);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Lỗi tải danh sách điểm:', error);
        this.grades = [];
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadStudents(): void {
    this.http.get<any>(
      `${this.apiUrl}/students`,
      {
        headers: this.getHeaders()
      }
    ).subscribe({
      next: (response) => {
        const data = this.getData(response, 'students');

        this.students = data.map((item: any) => ({
          id: item.id,
          student_code: item.student_code,
          full_name: this.getFullName(item) || 'Chưa có thông tin'
        }));

        this.grades = this.normalizeGrades(this.grades);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Lỗi tải danh sách sinh viên:', error);
      }
    });
  }

  loadSubjects(): void {
    this.http.get<any>(
      `${this.apiUrl}/subjects`,
      {
        headers: this.getHeaders()
      }
    ).subscribe({
      next: (response) => {
        this.subjects = this.getData(response, 'subjects');
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Lỗi tải danh sách môn học:', error);
      }
    });
  }

  search(): void {
    this.loadGrades();
  }

  filterBySubject(): void {
    this.loadGrades();
  }

  openAddModal(): void {
    if (!this.isAdmin) {
      return;
    }

    this.isEditing = false;
    this.selectedGrade = null;
    this.form = this.emptyForm();
    this.showModal = true;
  }

  openEditModal(grade: Grade): void {
    if (!this.isAdmin) {
      return;
    }

    this.isEditing = true;
    this.selectedGrade = grade;

    this.form = {
      student_id: grade.student_id,
      subject_id: grade.subject_id,
      attendance_score: grade.attendance_score,
      midterm_score: grade.midterm_score,
      final_score: grade.final_score,
      remarks: grade.remarks || ''
    };

    this.showModal = true;
  }

  viewGrade(grade: Grade): void {
    this.selectedGrade = grade;
    this.showDetailModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.form = this.emptyForm();
    this.selectedGrade = null;
  }

  closeDetailModal(): void {
    this.showDetailModal = false;
    this.selectedGrade = null;
  }

  saveGrade(): void {
    if (!this.isAdmin) {
      alert('Bạn không có quyền thực hiện chức năng này!');
      return;
    }

    if (!this.form.student_id || !this.form.subject_id) {
      alert('Vui lòng chọn sinh viên và môn học!');
      return;
    }

    const scores = [
      this.form.attendance_score,
      this.form.midterm_score,
      this.form.final_score
    ];

    for (const score of scores) {
      if (
        score === null ||
        score === undefined ||
        score === '' ||
        !Number.isFinite(Number(score)) ||
        Number(score) < 0 ||
        Number(score) > 10
      ) {
        alert('Vui lòng nhập đầy đủ điểm từ 0 đến 10!');
        return;
      }
    }

    const payload = {
      student_id: Number(this.form.student_id),
      subject_id: Number(this.form.subject_id),
      attendance_score: Number(this.form.attendance_score),
      midterm_score: Number(this.form.midterm_score),
      final_score: Number(this.form.final_score),
      remarks: this.form.remarks || ''
    };

    const request = this.isEditing && this.selectedGrade
      ? this.http.put(
          `${this.apiUrl}/grades/${this.selectedGrade.id}`,
          payload,
          { headers: this.getHeaders() }
        )
      : this.http.post(
          `${this.apiUrl}/grades`,
          payload,
          { headers: this.getHeaders() }
        );

    request.subscribe({
      next: () => {
        alert(
          this.isEditing
            ? 'Cập nhật điểm thành công!'
            : 'Thêm điểm thành công!'
        );

        this.closeModal();
        this.loadGrades();
      },
      error: (error) => {
        console.error('Lỗi lưu điểm:', error);

        alert(
          error?.error?.message ||
          'Không thể lưu điểm. Vui lòng kiểm tra lại!'
        );
      }
    });
  }

  deleteGrade(grade: Grade): void {
    if (!this.isAdmin) {
      return;
    }

    const confirmed = confirm(
      `Bạn có chắc chắn muốn xóa điểm của sinh viên ${grade.full_name}?`
    );

    if (!confirmed) {
      return;
    }

    this.http.delete(
      `${this.apiUrl}/grades/${grade.id}`,
      {
        headers: this.getHeaders()
      }
    ).subscribe({
      next: () => {
        alert('Xóa điểm thành công!');
        this.loadGrades();
      },
      error: (error) => {
        console.error('Lỗi xóa điểm:', error);

        alert(
          error?.error?.message ||
          'Không thể xóa điểm!'
        );
      }
    });
  }
}
