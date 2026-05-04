const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');
const app = express();
app.use(bodyParser.json());
app.use(cors());
// Thêm người dùng
app.post('/retro', (req, res) => {
const { name, email } = req.body;
const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
db.query(sql, [name, email], (err, result) => {
if (err) throw err;
res.send('User added successfully!');
});
});
// Lấy danh sách người dùng
app.get('/retro', (req, res) => {
const sql = 'SELECT * FROM users';
db.query(sql, (err, results) => {
if (err) throw err;
res.json(results);
});
});
// Cập nhật người dùng
app.put('/retro/:id', (req, res) => {
const { id } = req.params;
const { name, email } = req.body;
const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
db.query(sql, [name, email, id], (err, result) => {
if (err) throw err;
res.send('User updated successfully!');
});
});
// Xóa người dùng
app.delete('/retro/:id', (req, res) => {
const { id } = req.params;
const sql = 'DELETE FROM users WHERE id = ?';
db.query(sql, [id], (err, result) => {
if (err) throw err;
res.send('User deleted successfully!');
});
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});