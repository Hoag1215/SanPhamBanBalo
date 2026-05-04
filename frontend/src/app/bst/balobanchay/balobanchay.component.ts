import { Component, OnInit } from '@angular/core';
import { Product } from '../../../models/product.model';  // Import Product model
import { ProductService } from '../../product.service'; // Đảm bảo đường dẫn đúng
import { CartService } from '../../services/cart.service'; // Đảm bảo đường dẫn đúng
@Component({
  selector: 'app-balobanchay',
  templateUrl: './balobanchay.component.html',
  styleUrl: './balobanchay.component.css'
})

export class balobanchayComponent implements OnInit {
  searchTerm: string = ''; // Thêm biến searchTerm
  products: Product[] = [];  // Sử dụng Product thay cho Team

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) { }

  ngOnInit() {
    this.productService.getbalobanchay().subscribe(data => {
      this.products = data;
    });
  }
  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert('Sản phẩm đã được thêm vào giỏ hàng!');
  }
}