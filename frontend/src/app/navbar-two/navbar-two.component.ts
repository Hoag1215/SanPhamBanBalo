import { Component,OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-navbar-two',
  templateUrl: './navbar-two.component.html',
  styleUrl: './navbar-two.component.css'
})
export class NavbarTwoComponent implements OnInit {
  cartItemsCount: number = 0; // Biến đếm số lượng sản phẩm

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItemsCount = items.length; // Cập nhật số lượng sản phẩm
    });
  }
  
}
