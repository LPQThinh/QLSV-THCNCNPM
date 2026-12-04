
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

interface Faculty {
  id: number;
  faculty_code: string;
  faculty_name: string;
  description: string | null;
  total_classes?: number;
  total_teachers?: number;
}

@Component({
  selector: 'app-faculty-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './faculty-list.html',
  styleUrl: './faculty-list.css'
})
export class FacultyList implements OnInit {
  private apiUrl = 'http://localhost:5000/api/faculties';

  faculties: Faculty[] = [];
  keyword = '';
  loading = false;
  showForm = false;
  editingId: number | null = null;
  errorMessage = '';

  form = this.emptyForm();

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFaculties();
  }

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`
    });
  }

  private emptyForm() {
    return {
      faculty_code: '',
      faculty_name: '',
      description: ''
    };
  }

  loadFaculties(): void {
    this.loading = true;
    this.errorMessage = '';

    let params = new HttpParams();

    if (this.keyword.trim()) {
      params = params.set('keyword', this.keyword.trim());
    }

    this.http.get<any>(this.apiUrl, {
      headers: this.headers(),
      params
    }).subscribe({
      next: response => {
        this.faculties = response.data || [];
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error.error?.message || 'Không thể tải danh sách khoa.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  search(): void {
    this.loadFaculties();
  }

  resetSearch(): void {
    this.keyword = '';
    this.loadFaculties();
  }

  openAddForm(): void {
    this.editingId = null;
    this.form = this.emptyForm();
    this.errorMessage = '';
    this.showForm = true;
  }

  openEditForm(faculty: Faculty): void {
    this.editingId = faculty.id;

    this.form = {
      faculty_code: faculty.faculty_code,
      faculty_name: faculty.faculty_name,
      description: faculty.description || ''
    };

    this.errorMessage = '';
    this.showForm = true;
  }

  saveFaculty(): void {
    if (!this.form.faculty_code.trim() ||
        !this.form.faculty_name.trim()) {
      alert('Vui lòng nhập mã khoa và tên khoa.');
      return;
    }

    const payload = {
      faculty_code: this.form.faculty_code.trim(),
      faculty_name: this.form.faculty_name.trim(),
      description: this.form.description.trim()
    };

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

    request.subscribe({
      next: () => {
        alert(
          this.editingId
            ? 'Cập nhật khoa thành công!'
            : 'Thêm khoa thành công!'
        );

        this.showForm = false;
        this.loadFaculties();
      },
      error: error => {
        alert(
          error.error?.message || 'Không thể lưu thông tin khoa.'
        );
      }
    });
  }

  deleteFaculty(faculty: Faculty): void {
    const confirmed = confirm(
      `Bạn có chắc muốn xóa khoa "${faculty.faculty_name}"?`
    );

    if (!confirmed) return;

    this.http.delete(`${this.apiUrl}/${faculty.id}`, {
      headers: this.headers()
    }).subscribe({
      next: () => {
        alert('Xóa khoa thành công!');
        this.loadFaculties();
      },
      error: error => {
        alert(
          error.error?.message || 'Không thể xóa khoa.'
        );
      }
    });
  }

  closeForm(): void {
    this.showForm = false;
    this.errorMessage = '';
  }
}
