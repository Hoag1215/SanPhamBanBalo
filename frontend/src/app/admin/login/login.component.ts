import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {
  email: string = '';
  password: string = '';
  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);  // Đảm bảo role có giá trị đúng
        localStorage.setItem('adminName', res.name);
        if (res.role === 'admin') {
          this.router.navigate(['/admin']);  // Nếu là admin, chuyển hướng đến trang Admin
        } else {
          this.router.navigate(['/trangchu']);  // Nếu không phải admin, chuyển hướng đến trang người dùng
        }
        localStorage.setItem('isLoggedIn', 'true');
        alert('Đăng nhập thành công!');
        
        // Kiểm tra role và chuyển hướng
      },
      error: (err) => {
        alert('Lỗi đăng nhập: ' + err.error.message);
      },
    });
  }
}
