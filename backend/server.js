const express = require('express');
const mysql = require('mysql2'); 
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const bodyParser = require('body-parser');
const app = express();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const jwtSecret = 'secretkey';  // Bạn nên lưu key trong môi trường bảo mật, không hardcode ở đây.

app.use(cors());
app.use(express.json());
// Tạo thư mục uploads nếu chưa có
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('Đã tạo thư mục uploads!');
}
app.use(express.static(path.join(__dirname, 'public')));

// Kết nối đến MySQL
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '123456',
  database: 'balo',
};
let db;

db = mysql.createConnection(dbConfig);
console.log('Kết nối đến MySQL thành công!');

// Cấu hình Multer để lưu trữ tệp hình ảnh
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const uploads = multer({ storage: storage });

// API lấy danh sách sản phẩm
app.post('/api', (req, res) => {
  uploads.single('Image_Path')(req, res, function (err) {
    if (err) {
      console.error("UPLOAD ERROR:", err.message);
      return res.status(400).json({ error: err.message });
    }

    const { Name, Price, CatId } = req.body;
    const Image_Path = req.file ? `/uploads/${req.file.filename}` : null;

    if (!Name || !Price || !Image_Path || !CatId) {
      return res.status(400).json({ message: 'Thiếu thông tin sản phẩm' });
    }

    db.query(
      'INSERT INTO Product (Name, Price, Image_Path, CatId) VALUES (?, ?, ?, ?)',
      [Name, Price, Image_Path, CatId],
      (err, result) => {
        if (err) {
          console.error('DB ERROR:', err);
          return res.status(500).json({ message: 'Lỗi server' });
        }

        res.status(201).json({
          message: 'OK',
          id: result.insertId
        });
      }
    );
  });
});
app.get('/api/products', (req, res) => {
  db.query('SELECT * FROM Product', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Lỗi server' });
    }
    res.json(results);
  });
});
app.get('/orders', (req, res) => {
  const query = `
SELECT 
  u.id AS user_id,
  u.name AS user_name, 
  u.email AS user_email, 
  u.phone AS user_phone, 
  u.address AS user_address, 
  o.id AS order_id, 
  o.total_price AS total_price, 
  o.status AS order_status, 
  GROUP_CONCAT(oi.product_name ORDER BY oi.product_name) AS product_names, 
  GROUP_CONCAT(oi.price ORDER BY oi.product_name) AS prices
FROM 
  user u
JOIN 
  orders o ON u.id = o.user_id
JOIN 
  order_items oi ON o.id = oi.order_id
GROUP BY 
  o.id, u.id
ORDER BY 
  o.id ASC;
`;


  db.query(query,  (err, results) => {
    if (err) {
      console.error('Lỗi truy vấn:', err);
      return res.status(500).json({ error: err.message });
    }
    console.log('Kết quả truy vấn:', results);
    res.status(200).json(results);
  });
});

app.get('/orders/:id', (req, res) => {
  const { id } = req.params;
  const query = `
    SELECT 
      u.name AS user_name, 
      u.email AS user_email, 
      u.phone AS user_phone, 
      u.address AS user_address, 
      o.id AS order_id, 
      o.total_price AS total_price, 
      o.status AS order_status, 
      GROUP_CONCAT(
        CONCAT(oi.product_name) 
        ORDER BY oi.product_name ASC 
        SEPARATOR ', ') AS order_items
    FROM 
      user u
    JOIN 
      orders o ON u.id = o.user_id
    JOIN 
      order_items oi ON o.id = oi.order_id
    WHERE 
      o.id = ?
    GROUP BY
      o.id, u.id
  `;


  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Lỗi truy vấn:', err);
      return res.status(500).json({ error: err.message });
    }
    console.log('Kết quả truy vấn:', results);
    res.status(200).json(results);
  });
});
// API lấy sản phẩm theo danh mục
app.get('/api/products/category/:catId', (req, res) => {
  const { catId } = req.params;
  const query = 'SELECT * FROM Product WHERE CatId = ?';

  db.query(query, [catId], (err, results) => {
    if (err) {
      console.error('Lỗi truy vấn:', err);
      return res.status(500).json({ error: err.message });
    }
    console.log('Kết quả truy vấn:', results);
    res.status(200).json(results);
  });
});

// API lấy sản phẩm theo ID
app.get('/api/products/:id', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM Product WHERE Id = ?', [id], (err, results) => {
    if (err) {
      console.error('Lỗi khi lấy sản phẩm theo ID:', err);
      return res.status(500).json({ message: 'Lỗi server', error: err });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }
    res.status(200).json(results[0]);
  });
});

// API xóa sản phẩm
app.delete('/api/products/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM Product WHERE Id = ?', [id], (err, result) => {
    if (err) {
      console.error('Lỗi khi xóa sản phẩm:', err);
      return res.status(500).json({ message: 'Lỗi server', error: err });
    }
    if (result.affectedRows > 0) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Sản phẩm không tồn tại' });
    }
  });
});
app.delete('/orders/:id', (req, res) => {
  const userId = req.params.id;

  // Bước 1: Xóa tất cả các đơn hàng liên quan đến khách hàng
  db.query('DELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE user_id = ?)', [userId], (err, result) => {
    if (err) {
      console.error('Lỗi khi xóa các sản phẩm trong đơn hàng:', err);
      return res.status(500).json({ message: 'Lỗi server', error: err });
    }

    // Bước 2: Xóa các đơn hàng của khách hàng
    db.query('DELETE FROM orders WHERE user_id = ?', [userId], (err, result) => {
      if (err) {
        console.error('Lỗi khi xóa đơn hàng:', err);
        return res.status(500).json({ message: 'Lỗi server', error: err });
      }

      // Bước 3: Xóa khách hàng
      db.query('DELETE FROM user WHERE id = ?', [userId], (err, result) => {
        if (err) {
          console.error('Lỗi khi xóa khách hàng:', err);
          return res.status(500).json({ message: 'Lỗi server', error: err });
        }

        // Kiểm tra nếu có bản ghi bị xóa
        if (result.affectedRows > 0) {
          res.status(204).send();
        } else {
          res.status(404).json({ message: 'Khách hàng không tồn tại' });
        }
      });
    });
  });
});

// API cập nhật sản phẩm
app.put('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const { Name, Price, Image_Path, CatId } = req.body;

  if (!Name || !Price || !Image_Path || !CatId) {
    return res.status(400).json({ message: 'Thiếu thông tin sản phẩm cần cập nhật' });
  }

  db.query(
    'UPDATE Product SET Name = ?, Price = ?, Image_Path = ?, CatId = ? WHERE Id = ?',
    [Name, Price, Image_Path, CatId, id],
    (err, result) => {
      if (err) {
        console.error('Lỗi khi cập nhật sản phẩm:', err);
        return res.status(500).json({ message: 'Lỗi server', error: err });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Sản phẩm không tồn tại' });
      }

      res.status(200).json({
        message: 'Cập nhật sản phẩm thành công',
        product: { Id: id, Name, Price, Image_Path, CatId },
      });
    }
  );
});

// API thêm sản phẩm
app.post('/api', uploads.single('Image_Path'), (req, res) => {
  const { Name, Price, CatId } = req.body;
  const Image_Path = req.file ? `/uploads/${req.file.filename}` : null;

  if (!Name || !Price || !Image_Path || !CatId) {
    return res.status(400).json({ message: 'Thiếu thông tin sản phẩm' });
  }

  db.query(
    'INSERT INTO Product (Name, Price, Image_Path, CatId) VALUES (?, ?, ?, ?)',
    [Name, Price, Image_Path, CatId],
    (err, result) => {
      if (err) {
        console.error('Lỗi khi thêm sản phẩm:', err);
        return res.status(500).json({ message: 'Lỗi server', error: err });
      }

      res.status(201).json({
        message: 'Sản phẩm đã được thêm',
        product: { Id: result.insertId, Name, Price, Image_Path, CatId },
      });
    }
  );
});

// API để tạo đơn hàng và lưu thông tin khách hàng
app.post('/order', (req, res) => {
  const { user, cartItems, totalPrice } = req.body;

  // Kiểm tra dữ liệu đầu vào
  if (!user || !cartItems || cartItems.length === 0 || !totalPrice) {
    return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
  }

  // Lưu thông tin khách hàng
  db.query('INSERT INTO user SET ?', user, (err, userResult) => {
    if (err) {
      console.error('Lỗi khi lưu thông tin khách hàng:', err);
      return res.status(500).json({ error: 'Không thể lưu thông tin khách hàng' });
    }

    // Lưu thông tin đơn hàng
    const order = {
      user_id: userResult.insertId,
      total_price: totalPrice,
      status: 'pending',
    };

    db.query('INSERT INTO orders SET ?', order, (err, orderResult) => {
      if (err) {
        console.error('Lỗi khi lưu thông tin đơn hàng:', err);
        return res.status(500).json({ error: 'Không thể lưu thông tin đơn hàng' });
      }

      // Lưu thông tin các sản phẩm trong đơn hàng
      const orderId = orderResult.insertId;
      const orderItems = cartItems.map(item => [
        orderId,
        item.Id,
        item.Name,
        item.quantity,
        item.Price,
      ]);

      db.query(
        'INSERT INTO order_items (order_id, product_id, product_name, quantity, price) VALUES ?',
        [orderItems],
        (err) => {
          if (err) {
            console.error('Lỗi khi lưu thông tin sản phẩm:', err);
            return res.status(500).json({ error: 'Không thể lưu thông tin sản phẩm' });
          }

          res.status(200).json({ message: 'Đơn hàng đã được tạo thành công' });
        }
      );
    });
  });
});
app.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  // Kiểm tra nếu email đã tồn tại
  db.query('SELECT * FROM admin WHERE email = ?', [email], async (err, results) => {
      if (err) return res.status(500).json({ message: 'Lỗi server' });
      if (results.length > 0) {
          return res.status(400).json({ message: 'Email đã được sử dụng' });
      }

      // Hash mật khẩu
      const hashedPassword = await bcrypt.hash(password, 10);

      // Thêm admin vào cơ sở dữ liệu (role mặc định là 'admin' nếu không cung cấp)
      db.query(
          'INSERT INTO admin (name, email, password, role) VALUES (?, ?, ?, ?)',
          [name, email, hashedPassword, role || 'admin'],  // Đặt role mặc định là 'admin'
          (err, result) => {
              if (err) return res.status(500).json({ message: 'Lỗi server' });
              res.status(201).json({ message: 'Đăng ký thành công' });
          }
      );
  });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Tìm kiếm admin theo email
  db.query('SELECT * FROM admin WHERE email = ?', [email], async (err, results) => {
      if (err) return res.status(500).json({ message: 'Lỗi server' });
      if (results.length === 0) {
          return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
      }

      const admin = results[0];
      const isMatch = await bcrypt.compare(password, admin.password);

      if (!isMatch) {
          return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng' });
      }

      // Tạo token JWT với thông tin id, email và role
      const token = jwt.sign(
        { id: admin.id, email: admin.email, role: admin.role },
        jwtSecret,
        { expiresIn: '1h' }
      );

      res.json({
          message: 'Đăng nhập thành công',
          token, // Trả token cho client
          user: {
            id: admin.id,
            name: admin.name,
            email: admin.email,
            role: admin.role
          }
      });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
