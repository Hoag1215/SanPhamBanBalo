export interface Product {
  Id: number;
  Name: string;
  Price: number | null;       // Chỉ định kiểu 'number' hoặc 'null'
  Image_Path: File | null;    // Chỉ định kiểu 'File' hoặc 'null'
  CatId: number | null;  
  }
  