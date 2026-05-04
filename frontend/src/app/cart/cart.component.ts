import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';


@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'] // Sửa `styleUrl` thành `styleUrls`
})
export class CartComponent implements OnInit {



  cartItems: any[] = [];    // Giỏ hàng
  totalPrice: number = 0;   // Tổng tiền giỏ hàng
  customer = { 
    name: '', 
    email: '', 
    phone: '', 
    address: '',  
    inten: '' 
  }; // Thông tin khách hàng
  orderSuccess = false; // Trạng thái thanh toán thành công
  errorMessage = ''; // Lưu thông báo lỗi nếu thiếu thông tin

  constructor(private cartService: CartService, ) {}

  ngOnInit(): void {
    // Lấy danh sách sản phẩm trong giỏ hàng từ CartService
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.calculateTotal(); // Tính tổng khi giỏ hàng thay đổi
    });
  }

  // Hàm xử lý thanh toán
  submitOrder() {
    if (!this.isCustomerInfoComplete()) {
      this.errorMessage = 'Vui lòng nhập đầy đủ thông tin khách hàng để thanh toán!';
      return;
    }
  
    const orderData = {
      user: {
        name: this.customer.name,
        email: this.customer.email,
        phone: this.customer.phone,
        address: this.customer.address,
        inten: this.customer.inten,
      },
      cartItems: this.cartItems,
      totalPrice: this.totalPrice,
    };
  
  
    this.cartService.saveOrder(orderData).subscribe(
      response => {
        console.log('Đơn hàng đã được lưu:', response);
        this.orderSuccess = true;
        this.clearCart();
      },
      error => {
        console.error('Lỗi khi lưu đơn hàng:', error);
        this.errorMessage = 'Đã xảy ra lỗi khi lưu đơn hàng. Vui lòng thử lại.';
      }
    );
  
  }

  /**
   * Kiểm tra thông tin khách hàng đã đầy đủ chưa
   */
  isCustomerInfoComplete(): boolean {
    return this.customer.name !== '' && this.customer.email !== '' && this.customer.phone !== '' && this.customer.address !== '';
  }

  /**
   * Tải giỏ hàng từ CartService
   */
  loadCart(): void {
    this.cartService.getCartItems().subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  /**
   * Xóa một sản phẩm khỏi giỏ hàng
   * @param productId - ID của sản phẩm
   */
  removeFromCart(productId: number): void {
    this.cartService.removeFromCart(productId).subscribe(() => {
      this.loadCart(); // Tải lại giỏ hàng sau khi xóa
    });
  }

  /**
   * Xóa toàn bộ giỏ hàng
   */
  clearCart(): void {
    this.cartService.clearCart().subscribe(() => {
      this.cartItems = [];
      this.totalPrice = 0;
    });
  }

  // Tính tổng giỏ hàng
  calculateTotal(): void {
    this.totalPrice = this.cartService.getTotalPrice(); // Lấy tổng từ CartService
  }

}