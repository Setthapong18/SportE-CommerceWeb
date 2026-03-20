const express = require('express');
const connection = require('../connect');
const multer = require('multer');
const checkAuth = require('../middleware/checkAuth');
const router = express.Router();

// ตั้งค่าการเก็บไฟล์ใบเสร็จ
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/receipts'); // กำหนดที่เก็บไฟล์
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname); // ตั้งชื่อไฟล์ใหม่เพื่อป้องกันการชนกัน
    }
});

const upload = multer({ storage: storage });

router.post('/upload_receipt', checkAuth, upload.single('receipt'), (req, res) => {
    const orderID = req.body.orderID;
    const receiptFile = req.file ? req.file.path : null; // เก็บ path ของไฟล์ใบเสร็จ

    if (!receiptFile) {
        return res.status(400).send('เกิดข้อผิดพลาดในการอัปโหลดไฟล์');
    }

    // อัปเดตสถานะการสั่งซื้อและเก็บ path ของใบเสร็จ
    const sql = 'UPDATE tb_order SET order_status = ?, receipt_file = ? WHERE orderID = ?';
    connection.query(sql, ['ใบเสร็จอัปโหลดแล้ว', receiptFile, orderID], (err, result) => {
        if (err) {
            console.error('เกิดข้อผิดพลาดขณะอัปเดตคำสั่งซื้อ:', err);
            return res.status(500).send('เกิดข้อผิดพลาดขณะอัปเดตคำสั่งซื้อ');
        }

        res.redirect('/admin/order'); // กลับไปยังหน้ารายการคำสั่งซื้อ
    });
});

module.exports = router;
