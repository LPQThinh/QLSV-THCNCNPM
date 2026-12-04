
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

interface ClassItem {
  id: number;
  class_code: string;
  class_name: string;
  faculty_id: number;
  faculty_name?: string;
  academic_year?: string;
  description?: string;
  status: string;
  total_students?: number;
}

interface Faculty {
  id: number;
  faculty_name: string;
}

@Component({
  selector: 'app-class-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './class-list.html',
  styleUrl: './class-list.css'
})
export class ClassList implements OnInit {
  private apiUrl = 'http://localhost:5000/api/classes';
  private facultyUrl = 'http://localhost:5000/api/faculties';

  classes: ClassItem[] = [];
  faculties: Faculty[] = [];

  keyword = '';
  loading = false;
  errorMessage = '';

  showForm = false;
  editingId: number | null = null;

  form: any = this.emptyForm();

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFaculties();
    this.loadClasses();
  }

  private headers(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token || ''}`
    });
  }

  private updateView(): void {
    this.cdr.markForCheck();
  }

  private emptyForm(): any {
    return {
      class_code: '',
      class_name: '',
      faculty_id: '',
      academic_year: '',
      description: '',
      status: 'ACTIVE'
    };
  }

  loadFaculties(): void {
    this.http.get<any>(this.facultyUrl, {
      headers: this.headers()
    }).subscribe({
      next: (response) => {
        this.faculties = response.data || [];
        this.updateView();
      },
      error: () => {
        this.errorMessage = 'Không thể tải danh sách khoa.';
        this.updateView();
      }
    });
  }

  loadClasses(): void {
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
      next: (response) => {
        const data = response.data;
        this.classes = Array.isArray(data)
          ? data
          : (data?.classes || []);

        this.loading = false;
        this.updateView();
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage =
          error.error?.message || 'Không thể tải danh sách lớp học.';
        this.updateView();
      }
    });
  }

  search(): void {
    this.loadClasses();
  }

  resetSearch(): void {
    this.keyword = '';
    this.loadClasses();
  }

  openAddForm(): void {
    this.editingId = null;
    this.form = this.emptyForm();
    this.showForm = true;
    this.updateView();
  }

  openEditForm(item: ClassItem): void {
    this.editingId = item.id;
    this.form = {
      class_code: item.class_code,
      class_name: item.class_name,
      faculty_id: item.faculty_id,
      academic_year: item.academic_year || '',
      description: item.description || '',
      status: item.status
    };

    this.showForm = true;
    this.updateView();
  }

  closeForm(): void {
    this.showForm = false;
    this.editingId = null;
    this.updateView();
  }

  saveClass(): void {
    if (
      !this.form.class_code.trim() ||
      !this.form.class_name.trim() ||
      !this.form.faculty_id
    ) {
      alert('Vui lòng nhập mã lớp, tên lớp và chọn khoa.');
      return;
    }

    const payload = {
      ...this.form,
      faculty_id: Number(this.form.faculty_id)
    };

    const request = this.editingId
      ? this.http.put(`${this.apiUrl}/${this.editingId}`, payload, {
          headers: this.headers()
        })
      : this.http.post(this.apiUrl, payload, {
          headers: this.headers()
        });

    request.subscribe({
      next: () => {
        alert(this.editingId
          ? 'Cập nhật lớp thành công!'
          : 'Thêm lớp thành công!');

        this.closeForm();
        this.loadClasses();
      },
      error: (error) => {
        alert(error.error?.message || 'Không thể lưu thông tin lớp.');
      }
    });
  }

  deleteClass(item: ClassItem): void {
    if (!confirm(`Bạn có chắc muốn xóa lớp ${item.class_name}?`)) {
      return;
    }

    this.http.delete(`${this.apiUrl}/${item.id}`, {
      headers: this.headers()
    }).subscribe({
      next: () => {
        alert('Xóa lớp thành công!');
        this.loadClasses();
      },
      error: (error) => {
        alert(error.error?.message || 'Không thể xóa lớp học.');
      }
    });
  }

  statusLabel(status: string): string {
    return status === 'ACTIVE' ? 'Đang hoạt động' : 'Ngừng hoạt động';
  }
}
