const express = require('express');
const router = express.Router();
const mysql = require('mysql');

// ตั้งค่าการเชื่อมต่อฐานข้อมูล MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'dekdibbsfootballshop' // ชื่อฐานข้อมูลที่คุณระบุ
});

// เชื่อมต่อฐานข้อมูล
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to database');
});

// สร้างเส้นทางสำหรับสินค้าประเภทที่ 1
router.get('/footballboots', (req, res) => {
  const sql = 'SELECT pro_id, pro_name, detail, price, amount, image FROM products WHERE type_id = "001"';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render('footballboots', { products: results }); // เรนเดอร์หน้า footballboots พร้อมข้อมูล
  });
});

module.exports = router;
