import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  showNavbar: boolean = true;
  isDropdownVisible: boolean = false;
  

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Kiểm tra môi trường trình duyệt trước khi sử dụng localStorage
    if (typeof window !== 'undefined') {
      // Kiểm tra nếu người dùng đã đăng nhập từ localStorage
      if (localStorage.getItem('isLoggedIn') === 'true') {
        this.showNavbar = false;  // Nếu đăng nhập rồi, hiển thị navbar 2
      }
    }

    // Theo dõi thay đổi của route
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(event => {
      const url = this.router.url;

      // Nếu trang không phải là các trang cần navbar 2
      if (
        url === '/order' ||
        url === '/allproduct' ||
        url === '/add-product' ||
        url.includes('/editproduct/')
      ) {
        this.showNavbar = false;  // Ẩn navbar1, hiện navbar2
      } else {
        // Kiểm tra trạng thái đăng nhập từ localStorage
        if (typeof window !== 'undefined' && localStorage.getItem('isLoggedIn') === 'true') {
          this.showNavbar = false;  // Ẩn navbar1, hiển thị navbar2 khi đã đăng nhập
        } else {
          this.showNavbar = true;   // Hiện navbar1 nếu chưa đăng nhập
        }
      }
    });
  }

  goBackToNavbar(): void {
    this.showNavbar = true;  // Đổi trạng thái để hiển thị navbar 1
    if (typeof window !== 'undefined') {
      localStorage.setItem('isLoggedIn', 'false');  // Xóa trạng thái đăng nhập trong localStorage
    }
    alert('Đăng xuất thành công!');
    this.router.navigate(['/trangchu']);
  }

  showDropdown() {
    this.isDropdownVisible = true;
  }
  
  hideDropdown() {
    this.isDropdownVisible = false;
  }
  
}
