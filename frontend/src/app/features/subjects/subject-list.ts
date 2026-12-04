
import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface Subject {
  id: number;
  subject_code: string;
  subject_name: string;
  credits: number;
  status: string;
}

@Component({
  selector: 'app-subject-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './subject-list.html',
  styleUrl: './subject-list.css'
})
export class SubjectList implements OnInit {
  private apiUrl = 'http://localhost:5000/api/subjects';

  subjects: Subject[] = [];
  keyword = '';

  showModal = false;
  isEditing = false;
  loading = false;

  selectedSubject: Subject | null = null;

  form: any = this.emptyForm();

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadSubjects();
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  private emptyForm(): any {
    return {
      subject_code: '',
      subject_name: '',
      credits: 3,
      status: 'ACTIVE'
    };
  }

  loadSubjects(): void {
    this.loading = true;

    this.http.get<any>(this.apiUrl, {
      headers: this.getHeaders()
    }).subscribe({
      next: (res) => {
        this.subjects = Array.isArray(res)
          ? res
          : res.data || res.subjects || [];

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Lỗi tải môn học:', err);
        this.loading = false;
        alert(err.error?.message || 'Không thể tải danh sách môn học!');
        this.cdr.detectChanges();
      }
    });
  }

  get filteredSubjects(): Subject[] {
    const key = this.keyword.trim().toLowerCase();

    if (!key) {
      return this.subjects;
    }

    return this.subjects.filter(subject =>
      subject.subject_code?.toLowerCase().includes(key) ||
      subject.subject_name?.toLowerCase().includes(key)
    );
  }

  openAddModal(): void {
    this.isEditing = false;
    this.form = this.emptyForm();
    this.selectedSubject = null;
    this.showModal = true;
  }

  openEditModal(subject: Subject): void {
    this.isEditing = true;
    this.selectedSubject = subject;

    this.form = {
      subject_code: subject.subject_code,
      subject_name: subject.subject_name,
      credits: subject.credits,
      status: subject.status
    };

    this.showModal = true;
  }

  viewSubject(subject: Subject): void {
    this.selectedSubject = subject;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedSubject = null;
  }

  saveSubject(): void {
    if (
      !this.form.subject_code.trim() ||
      !this.form.subject_name.trim()
    ) {
      alert('Vui lòng nhập mã môn học và tên môn học!');
      return;
    }

    if (
      !Number.isInteger(Number(this.form.credits)) ||
      Number(this.form.credits) < 1
    ) {
      alert('Số tín chỉ phải là số nguyên lớn hơn 0!');
      return;
    }

    const payload = {
      subject_code: this.form.subject_code.trim(),
      subject_name: this.form.subject_name.trim(),
      credits: Number(this.form.credits),
      status: this.form.status
    };

    if (this.isEditing && this.selectedSubject) {
      this.http.put<any>(
        `${this.apiUrl}/${this.selectedSubject.id}`,
        payload,
        { headers: this.getHeaders() }
      ).subscribe({
        next: () => {
          alert('Cập nhật môn học thành công!');
          this.closeModal();
          this.loadSubjects();
        },
        error: (err) => {
          alert(err.error?.message || 'Cập nhật môn học thất bại!');
        }
      });
    } else {
      this.http.post<any>(
        this.apiUrl,
        payload,
        { headers: this.getHeaders() }
      ).subscribe({
        next: () => {
          alert('Thêm môn học thành công!');
          this.closeModal();
          this.loadSubjects();
        },
        error: (err) => {
          alert(err.error?.message || 'Thêm môn học thất bại!');
        }
      });
    }
  }

  deleteSubject(subject: Subject): void {
    const confirmed = confirm(
      `Bạn có chắc chắn muốn xóa môn học "${subject.subject_name}" không?`
    );

    if (!confirmed) {
      return;
    }

    this.http.delete<any>(
      `${this.apiUrl}/${subject.id}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => {
        alert('Xóa môn học thành công!');
        this.loadSubjects();
      },
      error: (err) => {
        alert(err.error?.message || 'Xóa môn học thất bại!');
      }
    });
  }
}
