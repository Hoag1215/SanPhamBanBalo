import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:3000/api'; // URL của API backend

  constructor(private http: HttpClient) { }

  // Phương thức để lấy dữ liệu từ bảng retro
   getAllProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products`);
  }
  getRetro(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/1`);
  }

  // Phương thức để lấy dữ liệu từ bảng BaloLaptop
  getbalolaptop(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/2`);
  }

  // Phương thức để lấy dữ liệu từ bảng Balodulich
  getbalodulich(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/3`);
  }

  // Phương thức để lấy dữ liệu từ bảng Balodihoc
  getbalodihoc(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/4`);
  }

  // Phương thức để lấy dữ liệu từ bảng Balochongnuoc
  getbalochongnuoc(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/5`);
  }

  // Phương thức để lấy dữ liệu từ bảng Balothoitrang
  getbalothoitrang(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/6`);
  }

  // Phương thức để lấy dữ liệu từ bảng Balocaocap
  getbalocaocap(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/7`);
  }

  // Phương thức để lấy dữ liệu từ bảng Balobanchay
  getbalobanchay(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/8`);
  }

  // Phương thức để lấy dữ liệu từ bảng balomoive
  getbalomoive(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/9`);
  }
  getDelete(productId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/${productId}`);
  }
    // Xóa sản phẩm
    deleteProduct(productId: number): Observable<any> {
      return this.http.delete(`${this.apiUrl}/products/${productId}`);
    }
  
    // Lấy thông tin sản phẩm theo ID
  getProductById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/${id}`);
  }

  // Cập nhật sản phẩm
  updateProduct(id: number, productData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/products/${id}`, productData);
  }
}
