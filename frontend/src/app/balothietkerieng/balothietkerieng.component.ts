import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';  // Import Product model
import { ProductService } from '../product.service'; // Đảm bảo đường dẫn đúng
import { CartService } from '../services/cart.service'; // Đảm bảo đường dẫn đúng
import { Router } from '@angular/router'; // Đảm bảo đường dẫn đúng
@Component({
  selector: 'app-balothietkerieng',
  templateUrl: './balothietkerieng.component.html',
  styleUrl: './balothietkerieng.component.css'
})

export class balothietkeriengComponent implements OnInit {
  searchTerm: string = ''; // Thêm biến searchTerm
  products: Product[] = [];  // Sử dụng Product thay cho Team

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit() {
    this.productService.getRetro().subscribe(
      (data) => {
        this.products = data;
      },
      (error) => {
        console.error('Lỗi khi lấy dữ liệu:', error);
      }
    );
  }
  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert('Sản phẩm đã được thêm vào giỏ hàng!');
  }
  detailProduct(productId: number): void {
    this.router.navigate(['/detailproduct', productId]); // Điều hướng tới trang sửa sản phẩm với ID
  }
  }




