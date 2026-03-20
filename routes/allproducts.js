const express = require('express');
const router = express.Router();
const mysql = require('mysql');

// ตั้งค่า MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'dekdibbsfootballshop'
});

// ดึงข้อมูลสินค้าทั้งหมดและส่งไปยังหน้า index.ejs
router.get('/', (req, res) => {
  let sql = 'SELECT * FROM products';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render('index', { products: results }); // ส่งข้อมูลสินค้าไปยังหน้า index.ejs
  });
});

module.exports = router;
