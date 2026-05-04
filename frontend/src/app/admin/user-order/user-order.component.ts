import { Component,OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

interface Order {
  user_id: number;
  user_name: string;
  user_email: string;
  user_phone: string;
  user_address: string;
  order_id: number;
  total_price: number;
  order_status: string;
  product_names: string[]; // Mảng tên sản phẩm
  prices: number; // Mảng giá sản phẩm
  
}

@Component({
  selector: 'app-user-order',
  templateUrl: './user-order.component.html',
  styleUrl: './user-order.component.css'
})

export class UserOrderComponent implements OnInit  {
  orders: Order[] = []; // Sử dụng interface Order
  

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getOrders();
  }

  getOrders(): void {
    this.http.get<Order[]>('http://localhost:3000/orders').subscribe(
      (response) => {
        this.orders = response; // Dữ liệu trả về đã là mảng, không cần split
      },
      (error) => {
        console.error('Lỗi khi tải danh sách đơn hàng:', error);
      }
    );
  }
  deleteUser(userId: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) {
      this.http.delete(`http://localhost:3000/orders/${userId}`).subscribe(
        (response) => {
          // Sau khi xóa thành công, gọi lại API để cập nhật danh sách khách hàng
          this.getOrders();
        },
        (error) => {
          console.error('Lỗi khi xóa khách hàng:', error);
        }
      );
    }
  }
  
}
