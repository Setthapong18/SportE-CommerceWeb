const express = require('express');
const router = express.Router();
const mysql = require('../connect');

// ฟังก์ชันเพื่อฟอร์แมตวันที่เป็นภาษาไทย
function formatThaiDate(dateString) {
    const monthsThai = [
        "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
        "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
    ];

    const daysThai = ["วันอาทิตย์", "วันจันทร์", "วันอังคาร", "วันพุธ", "วันพฤหัส", "วันศุกร์", "วันเสาร์"];

    const date = new Date(dateString);
    const day = daysThai[date.getDay()];
    const dayNumber = date.getDate();
    const month = monthsThai[date.getMonth()];
    const year = date.getFullYear() + 543; // ปรับปีให้เป็นปีพุทธศักราช
    
        // เพิ่มเวลาเข้าไป
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        const time = `${hours}:${minutes}:${seconds}`;

    return `${day} ที่ ${dayNumber} ${month} ${year} เวลา ${time}`;
}

// เส้นทางเพื่อดึงข้อมูลจาก tb_order
router.get('/payments', (req, res) => {
    const query = 'SELECT * FROM tb_order';
    
    mysql.query(query, (err, orders) => {
        if (err) {
            console.error('Error fetching orders:', err);
            return res.status(500).send('Error fetching orders');
        }

        // คำนวณราคารวมทั้งหมด
        let totalSum = orders.reduce((sum, order) => sum + order.total_price, 0);

        // ส่ง totalSum, orders และ formatThaiDate ไปยัง ejs
        res.render('paymentSummary', {
            orders: orders,
            totalSum: totalSum, // ส่งค่า totalSum
            formatThaiDate: formatThaiDate // ส่งฟังก์ชัน formatThaiDate ไปยัง EJS
        });
    });
});

module.exports = router;
