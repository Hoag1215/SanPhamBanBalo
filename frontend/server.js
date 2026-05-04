require('dotenv').config(); // Load biến môi trường từ .env

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Cấu hình CORS cho phép frontend truy cập API
app.use(express.json()); // Đọc dữ liệu dạng JSON

// Kết nối MySQL
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error('Lỗi kết nối tới MySQL:', err);
    return;
  }
  console.log('Kết nối MySQL thành công');
});

// API để lấy dữ liệu 
app.get('/api', (req, res) => {
  const query = 'SELECT * FROM Product';
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(200).json(results);
  });
});

// API lấy sản phẩm theo danh mục
app.get('/api/products/category/:catId', (req, res) => {
  const { catId } = req.params;
  const query = 'SELECT * FROM Product WHERE CatId = ?';
  db.query(query, [catId], (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.status(200).json(results);
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
