const express = require('express');
const router = express.Router();
const mysql = require('mysql');

// ตั้งค่าการเชื่อมต่อฐานข้อมูล MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'dekdibbsfootballshop' // ชื่อฐานข้อมูลของคุณ
});

// เชื่อมต่อฐานข้อมูล
db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to database');
});

// เส้นทางสำหรับแสดง Football Equipment (ประเภทที่ 2)
router.get('/footballEquipment', (req, res) => {
  const sql = 'SELECT pro_id, pro_name, price, image FROM products WHERE type_id = "002"';
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render('footballEquipment', { products: results }); // เรนเดอร์หน้า footballEquipment พร้อมข้อมูล
  });
});

module.exports = router;
