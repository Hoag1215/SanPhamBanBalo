drop database balo;

CREATE DATABASE balo;

USE balo;

CREATE TABLE Category (
  Id INT PRIMARY KEY,
  CatName VARCHAR(50) NOT NULL
);

CREATE TABLE user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    inten VARCHAR(255)
);
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    total_price DECIMAL(10, 2),
    status VARCHAR(50),
    FOREIGN KEY (user_id) REFERENCES user(id)
);
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    product_name VARCHAR(255),
    quantity INT,
    price DECIMAL(10, 2),
    FOREIGN KEY (order_id) REFERENCES orders(id)
);
CREATE TABLE Product (
  Id INT AUTO_INCREMENT PRIMARY KEY,
  Name VARCHAR(100) NOT NULL,
  Price DECIMAL(10,3) NOT NULL,
  Image_Path VARCHAR(255) NOT NULL,
  CatId INT,
  FOREIGN KEY (CatId) REFERENCES Category(Id)
);
CREATE TABLE admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO category (Id, catName) VALUES
(1, 'Balo Thiết kế riêng'),
(2, 'Balo Laptop'),
(3, 'Balo Du lịch'),
(4, 'Balo Đi học'),
(5, 'Balo Chống nước'),
(6, 'Balo Thời trang'),
(7, 'Balo Cao cấp'),
(8, 'Balo Bán chạy'),
(9, 'Balo Mới về');

INSERT INTO Product (Name, Price, Image_Path, CatId) VALUES
