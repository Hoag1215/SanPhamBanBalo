import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-slideshow',
  templateUrl: './slideshow.component.html',
  styleUrls: ['./slideshow.component.css']
})
export class SlideshowComponent implements OnInit {
  slideIndex: number = 0;

  slidesData = [
    { src: '../../assets/img/trangchu/banner5.jpg', alt: 'banner5' },
    { src: '../../assets/img/trangchu/banner3.jpg', alt: 'banner3' },
    { src: '../../assets/img/trangchu/banner1.jpg', alt: 'banner1' },
    { src: '../../assets/img/trangchu/banner4.jpg', alt: 'banner4' },
    { src: '../../assets/img/trangchu/banner2.jpg', alt: 'banner2' }
  ];

  constructor() { }

  ngOnInit(): void {
    this.showSlide(this.slideIndex);
  }

  // Hàm hiển thị slide hiện tại
  showSlide(index: number): void {
    if (index >= this.slidesData.length) {
      this.slideIndex = 0; // Quay lại slide đầu tiên nếu đã hết slide
    } else if (index < 0) {
      this.slideIndex = this.slidesData.length - 1; // Quay lại slide cuối nếu đi ngược
    } else {
      this.slideIndex = index;
    }
  }

  // Hàm thay đổi slide khi người dùng click vào mũi tên
  changeSlide(direction: number): void {
    // Cập nhật slideIndex với vòng lặp
    this.slideIndex = (this.slideIndex + direction + this.slidesData.length) % this.slidesData.length;
  }
}
