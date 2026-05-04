import { Component, OnInit} from '@angular/core';
import { Product } from '../../models/product.model';  // Import Product model
import { ProductService } from '../product.service'; // Đảm bảo đường dẫn đúng
import { CartService } from '../services/cart.service'; // Đảm bảo đường dẫn đúng

@Component({
  selector: 'app-trangchu',
  templateUrl: './trangchu.component.html',
  styleUrl: './trangchu.component.css'
})

export class TrangchuComponent implements OnInit {
  products: Product[] = [];  // Sử dụng Product thay cho Team

  constructor(private productService: ProductService,private cartService: CartService) { }

  ngOnInit() {
    this.productService.getRetro().subscribe(data => {
      this.products = data;
    });
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert('Sản phẩm đã được thêm vào giỏ hàng!');
  }
}
