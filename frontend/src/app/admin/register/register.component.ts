import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onRegister(): void {
    this.authService.register(this.name, this.email, this.password).subscribe({
      next: () => {
        alert('Đăng ký thành công!');
        this.router.navigate(['/admin/login']);
      },
      error: (err) => {
        alert('Lỗi đăng ký: ' + err.error.message);
      },
    });
  }
}
