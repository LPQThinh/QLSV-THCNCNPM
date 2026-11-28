
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface DashboardData {
  students: number;
  activeStudents: number;
  teachers: number;
  classes: number;
  faculties: number;
  subjects: number;
  grades: number;
  assignments: number;
  recentStudents: {
    id: number;
    student_code: string;
    full_name: string | null;
    class_name: string | null;
    status: string;
  }[];
}

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.html',
  styleUrl: './overview.css'
})
export class Overview implements OnInit {
  private apiUrl = 'http://localhost:5000/api/dashboard/overview';

  loading = false;
  error = '';

  data: DashboardData = {
    students: 0,
    activeStudents: 0,
    teachers: 0,
    classes: 0,
    faculties: 0,
    subjects: 0,
    grades: 0,
    assignments: 0,
    recentStudents: []
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    const token = localStorage.getItem('token');

    if (!token) {
      this.error = 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';
      this.loading = false;
      return;
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    this.loading = true;
    this.error = '';

    this.http.get<any>(this.apiUrl, { headers }).subscribe({
      next: (response) => {
        const stats = response.data?.statistics;

        if (!stats) {
          this.error = 'Dữ liệu Dashboard không đúng định dạng.';
          this.loading = false;
          return;
        }

        this.data = {
          students: Number(stats.totalStudents) || 0,
          activeStudents: Number(stats.activeStudents) || 0,
          teachers: Number(stats.totalTeachers) || 0,
          classes: Number(stats.totalClasses) || 0,
          faculties: Number(stats.totalFaculties) || 0,
          subjects: Number(stats.totalSubjects) || 0,
          grades: Number(stats.totalGrades) || 0,
          assignments: Number(stats.totalAssignments) || 0,
          recentStudents: response.data.recentStudents || []
        };

        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.message ||
          'Không thể tải dữ liệu Dashboard. Vui lòng thử lại.';
        this.loading = false;
      }
    });
  }

  getStatus(status: string): string {
    const statuses: Record<string, string> = {
      ACTIVE: 'Đang học',
      INACTIVE: 'Ngừng học',
      GRADUATED: 'Đã tốt nghiệp',
      SUSPENDED: 'Bảo lưu'
    };

    return statuses[status] || status;
  }
}
