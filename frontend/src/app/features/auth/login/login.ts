
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onLogin(): void {
    if (!this.username.trim() || !this.password) {
      this.errorMessage = 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu';
      return;
    }

    this.errorMessage = '';
    this.isLoading = true;

    this.authService.login(this.username.trim(), this.password).subscribe({
      next: (response) => {
        this.isLoading = false;

        switch (response.user.role) {
          case 'ADMIN':
            this.router.navigate(['/admin']);
            break;

          case 'TEACHER':
            this.router.navigate(['/teacher']);
            break;

          case 'STUDENT':
            this.router.navigate(['/student']);
            break;

          default:
            this.errorMessage = 'Vai trò tài khoản không hợp lệ';
            this.authService.logout();
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || 'Đăng nhập thất bại. Vui lòng thử lại';
      }
    });
  }
}
