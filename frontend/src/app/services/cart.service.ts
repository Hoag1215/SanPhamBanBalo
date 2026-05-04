import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<any[]>([]); 
  private apiUrl = 'http://localhost:3000/order'; // Giỏ hàng dưới dạng BehaviorSubject

  constructor(private http: HttpClient) {}


  submitOrder(user: any, cartItems: any[], totalPrice: number): Observable<any> {
    const orderData = {
      user: user,
      cartItems: cartItems,
      totalPrice: totalPrice
    };

    return this.http.post<any>(this.apiUrl, orderData);
  }
  /**
   * Lấy danh sách sản phẩm trong giỏ hàng
   */
  getCartItems(): Observable<any[]> {
    return this.cartItems.asObservable();  // Trả về Observable
  }

  /**
   * Xóa sản phẩm khỏi giỏ hàng
   * @param productId - ID của sản phẩm cần xóa
   */
  removeFromCart(productId: number): Observable<void> {
    const items = this.cartItems.value.filter(item => item.Id !== productId);
    this.cartItems.next(items);  // Cập nhật giỏ hàng
    return of(); // Trả về một Observable rỗng
  }

  /**
   * Xóa toàn bộ giỏ hàng
   */
  clearCart(): Observable<void> {
    this.cartItems.next([]);  // Xóa toàn bộ giỏ hàng
    return of(); // Trả về một Observable rỗng
  }

  // Sửa lại CartService để đảm bảo tính tổng chính xác
  getTotalPrice(): number {
    return this.cartItems.value.reduce((total: number, item: any) => {
      const price = Number(item.Price);  // Chuyển giá trị thành số
      console.log('Item Price:', item.Price, 'Converted to:', price); // Kiểm tra giá trị
      return total + (isNaN(price) ? 0 : price); // Nếu không hợp lệ, trả về 0
    }, 0);
  }
  
  /**
   * Thêm sản phẩm vào giỏ hàng
   * @param item - Sản phẩm cần thêm vào giỏ hàng
   */
  addToCart(item: any): void {
    const currentItems = this.cartItems.value;
    this.cartItems.next([...currentItems, item]);  // Thêm sản phẩm vào giỏ hàng
  }

  /**
   * Lấy giá trị giỏ hàng hiện tại
   */
  getCartItemsValue() {
    return this.cartItems.getValue();  // Trả về giá trị mảng sản phẩm trong giỏ hàng
  }
  saveOrder(orderData: any): Observable<any> {
    return this.http.post(this.apiUrl, orderData);
  }
}
