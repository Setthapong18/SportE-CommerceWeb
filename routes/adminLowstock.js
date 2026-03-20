const express = require('express');
const connection = require('../connect'); // เชื่อมต่อฐานข้อมูล
const checkAuth = require('../middleware/checkAuth'); // Middleware สำหรับตรวจสอบสิทธิ์
const router = express.Router();

// Route เพื่อดึงข้อมูลจากตาราง Products ที่เหลือจำนวนน้อยกว่า 10 ชิ้น
router.get('/admin/lowstock', checkAuth, (req, res) => {
    const sql = 'SELECT pro_id, pro_name, detail, type_id, price, amount, image FROM Products WHERE amount < 10'; // เพิ่มฟิลด์ image
    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).send(err); // ถ้ามีข้อผิดพลาด ให้ส่ง response 500
        }
        // ส่งข้อมูลไปยัง adminLowstock.ejs
        res.render('adminLowstock', { products: results }); // ส่งข้อมูลที่มีฟิลด์ image ไปยัง EJS
    });
});


module.exports = router;
