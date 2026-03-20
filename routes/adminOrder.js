const express = require('express');
const connection = require('../connect');
const checkAuth = require('../middleware/checkAuth');
const router = express.Router();

// Route เพื่อดึงข้อมูลจากตาราง tb_order
router.get('/admin/order', checkAuth, (req, res) => {
    const sql = 'SELECT * FROM tb_order'; // SQL สำหรับดึงข้อมูลจาก Order
    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }
        // เรนเดอร์ฟอร์ม adminOrder พร้อมข้อมูลที่ดึงมา
        res.render('adminOrder', { orders: results }); // ส่งข้อมูล orders ไปยังไฟล์ adminOrder.ejs
    });
});

module.exports = router;

