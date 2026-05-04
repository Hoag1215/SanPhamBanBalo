import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
@Component({
  selector: 'app-addproduct',
  templateUrl: './addproduct.component.html',
  styleUrl: './addproduct.component.css'
})
export class AddproductComponent {
  product = {
    Name: '',
    Price: null as number | null,
    Image_Path: null as File | null,
    CatId: null as number | null,
  };

  categories = [
    { Id: 1, Name: 'Balo Thiết kế riêng' },
    { Id: 2, Name: 'Balo Laptop' },
    { Id: 3, Name: 'Balo Du lịch' },
    { Id: 4, Name: 'Balo Đi học' },
    { Id: 5, Name: 'Balo Chống nước' },
    { Id: 6, Name: 'Balo Thời trang' },
    { Id: 7, Name: 'Balo Cao cấp' },
    { Id: 8, Name: 'Balo Mới về' },
    { Id: 9, Name: 'Balo Bán chạy' },
  ];

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  addProduct() {
    console.log('Sản phẩm được thêm:', this.product);
  const url = 'http://localhost:3000/api';
  this.http.post(url, this.product).subscribe(
    (response) => {
      alert('Thêm sản phẩm thành công , mời bạn quay lại trang danh sách sản phẩm !');
      this.product = { Name: '', Price: null, Image_Path: null, CatId: null }; // Reset form
    },
    (error) => {
      console.error('Lỗi khi thêm sản phẩm:', error);
      alert('Lỗi khi thêm sản phẩm , có thể bạn nhập trùng id hoặc thiếu dữ liệu!');
    }
  );
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      this.product.Image_Path = file;
      console.log('File đã chọn:', file);
    }
  }
  onSubmit(): void {
    const formData = new FormData();
  
    // Kiểm tra và thêm từng trường
    if (this.product.Name) {
      formData.append('Name', this.product.Name);
    } else {
      console.error('Thiếu trường Name');
    }
  
    if (this.product.Price !== null) {
      formData.append('Price', this.product.Price.toString());
    } else {
      console.error('Thiếu trường Price');
    }
  
    if (this.product.CatId !== null) {
      formData.append('CatId', this.product.CatId.toString());
    } else {
      console.error('Thiếu trường CatId');
    }
  
    if (this.product.Image_Path) {
      formData.append('Image_Path', this.product.Image_Path, this.product.Image_Path.name);
    } else {
      console.error('Thiếu trường Image_Path');
    }
  
    // Debugging: Kiểm tra xem FormData đã đúng chưa
    console.log('FormData:', formData);
  
    const url = 'http://localhost:3000/api';
    this.http.post(url, formData).subscribe(
      (response) => {
        alert('Thêm sản phẩm thành công!');
        // Reset form sau khi thêm sản phẩm
        this.product = {
          Name: '',
          Price: null,
          Image_Path: null,
          CatId: null,
        };
      },
      (error) => {
        console.error('Lỗi khi thêm sản phẩm:', error);
        alert('Lỗi khi thêm sản phẩm, kiểm tra console để biết thêm chi tiết.');
      }
    );
    this.router.navigate(['/allproduct']);
}
}
