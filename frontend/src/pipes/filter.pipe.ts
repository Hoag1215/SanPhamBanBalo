import { Pipe, PipeTransform } from '@angular/core';
import { ProductService } from '../app/product.service';
import { Product } from '../models/product.model';
@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
   constructor(private productService: ProductService) {}
  transform(items: any[], searchTerm: string): any[] {
    if (!items) return [];
    if (!searchTerm) return items;

    searchTerm = searchTerm.toLowerCase();
    return items.filter(item => item.Name.toLowerCase().includes(searchTerm));
  }
  products: Product[] = [];

  ngOnInit(): void {
    this.getProducts();
  }

  // Lấy danh sách sản phẩm
  getProducts(): void {
    this.productService.getAllProducts().subscribe((data) => (this.products = data));
  }

  // Xóa sản phẩm
  deleteProduct(items: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      this.productService.deleteProduct(items).subscribe({
        next: () => {
          alert('Xóa sản phẩm thành công!');
          this.getProducts(); // Refresh danh sách sau khi xóa
        },
        error: (err) => console.error('Lỗi khi xóa sản phẩm:', err),
      });
    }
  }

}
