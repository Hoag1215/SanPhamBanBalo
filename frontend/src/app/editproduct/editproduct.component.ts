import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-editproduct',
  templateUrl: './editproduct.component.html',
  styleUrls: ['./editproduct.component.css']
})
export class EditproductComponent implements OnInit {

  product: any = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const productId = +this.route.snapshot.params['id']; // Lấy ID từ URL
    this.productService.getProductById(productId).subscribe(data => {
      this.product = data; // Cập nhật thông tin sản phẩm từ API
    }, error => {
      console.error('Lỗi khi lấy dữ liệu sản phẩm:', error);
    });
  }

  onSubmit(): void {
    if (!this.product) {
      console.error('Sản phẩm không hợp lệ');
      return;
    }
    

    // Gửi yêu cầu cập nhật sản phẩm
    this.productService.updateProduct(this.product.Id, this.product).subscribe(() => {
      alert('Cập nhật sản phẩm thành công.');
      this.router.navigate(['/allproduct']);  // Quay lại trang danh sách sản phẩm
    }, error => {
      console.error('Lỗi khi cập nhật sản phẩm:', error);
    });
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      this.product.Image_Path = file;
      console.log('File đã chọn:', file);
    }
  }

}
