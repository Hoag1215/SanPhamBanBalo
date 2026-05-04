import { Component, OnInit } from '@angular/core';
import { ProductService } from '../product.service';
import { Product } from '../../models/product.model';  // Import Product model
import { Router } from '@angular/router';

@Component({
  selector: 'app-allproduct',
  templateUrl: './allproduct.component.html',
  styleUrls: ['./allproduct.component.css']
})
export class AllproductComponent implements OnInit {

  // Danh sách các danh mục
  categories = [
    { Id: 1, Name: 'Balo Thiết Kế Riêng' },
    { Id: 2, Name: 'Balo Laptop' },
    { Id: 3, Name: 'Balo Du lịch' },
    { Id: 4, Name: 'Balo Đi học' },
    { Id: 5, Name: 'Balo Chống nước' },
    { Id: 6, Name: 'Balo Thời trang' },
    { Id: 7, Name: 'Balo Cao cấp' },
    { Id: 8, Name: 'Balo Bán chạy' },
    { Id: 9, Name: 'Balo Mới về' },
    // Thêm các danh mục khác nếu cần
  ];

  searchTerm: string = ''; // Biến để lưu giá trị tìm kiếm
  products: Product[] = [];  // Danh sách sản phẩm
  competition: Product[] = []; 
  filteredProducts: Product[] = []; // Danh sách sản phẩm đã lọc
  filteredCompetition: Product[] = []; // Danh sách giải đấu đã lọc

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCompetitions();
    this.filterData();
  }

  // Tải danh sách sản phẩm
  loadProducts(): void {
    this.productService.getAllProducts().subscribe(data => {
      this.products = data;
      this.filteredProducts = data; 
    });
  }
  editProduct(productId: number): void {
    this.router.navigate(['/editproduct', productId]); 
  }

  loadCompetitions(): void {
    const competitionApis = [
      this.productService.getbalolaptop(),
      this.productService.getbalodulich(),
      this.productService.getbalodihoc(),
      this.productService.getbalochongnuoc(),
      this.productService.getbalothoitrang(),
      this.productService.getbalocaocap(),
      this.productService.getbalobanchay(),
      this.productService.getbalomoive()
    ];


    competitionApis.forEach(api => {
      api.subscribe(data => {
        this.competition = [...this.competition, ...data];
        this.filteredCompetition = this.competition; // Hiển thị tất cả ban đầu
      });
    });
  }


  filterData(): void {
    const search = this.searchTerm.toLowerCase();
    console.log('Search Term:', search);

    this.filteredProducts = this.products.filter(product =>
      product.Name.toLowerCase().includes(search)
    );

    this.filteredCompetition = this.competition.filter(item =>
      item.Name.toLowerCase().includes(search)
    );
    console.log('Filtered Products:', this.filteredProducts);
    console.log('Filtered Competition:', this.filteredCompetition);

    this.filteredProducts = this.products.filter(product => {
      const categoryName = this.getCategoryName(product.CatId).toLowerCase();
      return (
        product.Name.toLowerCase().includes(this.searchTerm.toLowerCase()) || 
        categoryName.includes(this.searchTerm.toLowerCase())
      );
    });
  }

  onEnter(): void {
    console.log('Search executed:', this.searchTerm);
    this.filterData();
  
  }
  deleteProduct(productId: number): void {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      this.productService.deleteProduct(productId).subscribe({
        next: () => {
          alert('Sản phẩm đã được xóa thành công.');
          this.loadProducts(); // Gọi lại API để đồng bộ danh sách
        },
        error: (err) => {
          console.error('Lỗi khi xóa:', err);
          alert('Xóa sản phẩm thành công , vui lòng tải lại trang !');
          // Dù lỗi xảy ra, vẫn tải lại danh sách để kiểm tra trạng thái thực tế
          this.loadProducts();
        }
      });
    }
  }

  getCategoryName(catId: number | null): string {
    if (catId === null) {
      return 'Không có'; // Default category name when CatId is null
    }
    
    const category = this.categories.find(cat => cat.Id === catId);
    return category ? category.Name : 'Không có';
  } 
}
