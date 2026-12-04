
import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { finalize } from 'rxjs';

interface Statistics {
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  totalFaculties: number;
  totalSubjects: number;
  activeStudents: number;
  totalGrades: number;
  totalAssignments: number;
}

interface RecentStudent {
  id: number;
  student_code: string;
  full_name: string;
  class_name: string | null;
  status: string;
}

interface DashboardResponse {
  message: string;
  data: {
    statistics: Statistics;
    recentStudents: RecentStudent[];
  };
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
  errorMessage = '';

  statistics: Statistics = {
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    totalFaculties: 0,
    totalSubjects: 0,
    activeStudents: 0,
    totalGrades: 0,
    totalAssignments: 0
  };

  recentStudents: RecentStudent[] = [];

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadOverview();
  }

  loadOverview(): void {
    this.loading = true;
    this.errorMessage = '';

    this.cdr.detectChanges();

    this.http.get<DashboardResponse>(this.apiUrl)
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response) => {
          if (!response?.data?.statistics) {
            this.errorMessage =
              'Dữ liệu tổng quan không đúng định dạng.';
            return;
          }

          this.statistics = response.data.statistics;
          this.recentStudents = response.data.recentStudents || [];

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Dashboard error:', error);

          this.errorMessage =
            error.error?.message ||
            'Không thể tải dữ liệu tổng quan.';

          this.cdr.detectChanges();
        }
      });
  }

  getStatusLabel(status: string): string {
    switch (status?.toUpperCase()) {
      case 'ACTIVE':
        return 'Đang học';

      case 'INACTIVE':
        return 'Ngừng học';

      case 'SUSPENDED':
        return 'Bảo lưu';

      default:
        return status || 'Không xác định';
    }
  }
}
