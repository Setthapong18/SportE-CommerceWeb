const express = require('express');
const connection = require('../connect');
const checkAuth = require('../middleware/checkAuth');
const router = express.Router();

// Route สำหรับลบคำสั่งซื้อ
router.post('/cancel_order', checkAuth, (req, res) => {
    const orderID = req.body.orderID; // รับ orderID จากฟอร์ม

    // SQL สำหรับลบคำสั่งซื้อจากฐานข้อมูล
    const sql = 'DELETE FROM tb_order WHERE orderID = ?';

    // ลบคำสั่งซื้อโดยใช้ orderID
    connection.query(sql, [orderID], (err, result) => {
        if (err) {
            console.error('เกิดข้อผิดพลาดขณะลบคำสั่งซื้อ:', err);
            return res.status(500).send('เกิดข้อผิดพลาดขณะลบคำสั่งซื้อ');
        }

        // ตรวจสอบผลลัพธ์ว่ามีการลบข้อมูลหรือไม่
        if (result.affectedRows === 0) {
            return res.status(404).send('ไม่พบคำสั่งซื้อที่คุณต้องการลบ');
        }

        // ลบสำเร็จแล้ว redirect กลับไปยังหน้ารายการคำสั่งซื้อ
        res.redirect('/admin/order');
    });
});

module.exports = router;
