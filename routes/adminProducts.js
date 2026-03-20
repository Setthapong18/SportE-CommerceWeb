const express = require('express');
const connection = require('../connect'); // สมมติว่ามีการตั้งค่าการเชื่อมต่อฐานข้อมูลที่นี่
const checkAuth = require('../middleware/checkAuth'); // สมมติว่าคุณมี middleware สำหรับการตรวจสอบสิทธิ์
const router = express.Router();

// Route เพื่อดึงข้อมูลจากตาราง Products
router.get('/admin/products', checkAuth, (req, res) => {
    const sql = 'SELECT * FROM Products'; // SQL สำหรับดึงข้อมูลจากตาราง Products
    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).send(err); // ถ้ามีข้อผิดพลาด ให้ส่ง response 500
        }
        // แสดงหน้า adminProducts.ejs และส่งข้อมูลผลิตภัณฑ์ที่ดึงมา
        res.render('adminProducts', { products: results }); // ส่งข้อมูลผลิตภัณฑ์ไปยัง adminProducts.ejs
    });
});

module.exports = router;
