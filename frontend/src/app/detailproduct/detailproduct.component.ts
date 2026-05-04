import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { CartService } from '../services/cart.service'; // Đảm bảo đường dẫn đúng


@Component({
  selector: 'app-detailproduct',
  templateUrl: './detailproduct.component.html',
  styleUrl: './detailproduct.component.css'
})
export class DetailproductComponent implements OnInit{
  product: any = {};
  
    constructor(
      private route: ActivatedRoute,
      private productService: ProductService,
      private router: Router,
      private cartService: CartService
    ) { }
  
    ngOnInit(): void {
      const productId = +this.route.snapshot.params['id']; // Lấy ID từ URL
      this.productService.getProductById(productId).subscribe(
        (data) => {
          this.product = data;  // Gán thông tin sản phẩm vào biến product
        },
        (error) => {
          console.error('Lỗi khi lấy dữ liệu sản phẩm:', error);
        }
      );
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

    getCategoryName(catId: number): string {
      switch (catId) {
        case 1: return 'Balo Thiết kế riêng';
        case 2: return 'Balo Laptop';
        case 3: return 'Balo Du lịch';
        case 4: return 'Serie A';
        case 5: return 'balochongnuoc';
        case 6: return 'Balo Thời trang';
        case 7: return 'Châu Âu';
        case 8: return 'Châu Mỹ';
        case 9: return 'Châu Á';
        default: return 'Chưa xác định';
      }
    }

    addToCart(product: any) {
      this.cartService.addToCart(product);
      alert('Sản phẩm đã được thêm vào giỏ hàng!');
    }

  }