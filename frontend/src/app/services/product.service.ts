import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // Lấy danh sách tất cả sản phẩm
  getAllProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products`);
  }

  // Lấy sản phẩm theo danh mục
  getProductsByCategory(catId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/${catId}`);
  }
}
