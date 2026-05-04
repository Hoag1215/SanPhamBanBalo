import { Component, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';  // Import Product model
import { ProductService } from '../../product.service'; // Đảm bảo đường dẫn đúng
import { CartService } from '../../services/cart.service'; // Đảm bảo đường dẫn đúng
@Component({
  selector: 'app-balothoitrang',
  templateUrl: './balothoitrang.component.html',
  styleUrl: './balothoitrang.component.css'
})

export class balothoitrangComponent implements OnInit {
  searchTerm: string = ''; // Thêm biến searchTerm
  products: Product[] = [];  // Sử dụng Product thay cho Team

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit() {
    this.productService.getbalothoitrang().subscribe(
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
}