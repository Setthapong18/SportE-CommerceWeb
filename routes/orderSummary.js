var express = require('express');
var router = express.Router();
var mysql = require('../connect'); // เรียกใช้การเชื่อมต่อฐานข้อมูล

// เส้นทางสำหรับแสดงข้อมูลคำสั่งซื้อที่ชำระเงินแล้ว
router.get('/order-summary', (req, res) => {
    const sql = `
        SELECT o.orderID, o.cus_name, o.total_price, o.order_status, 
               p.PayName, p.PayAddress, p.TotalAll, 
               od.pro_id, od.orderPrice, od.orderQTY, od.Total, 
               pr.pro_name
        FROM tb_order o
        JOIN payment p ON o.cus_id = p.cus_id
        JOIN order_detail od ON o.orderID = od.orderID
        JOIN products pr ON od.pro_id = pr.pro_id
        WHERE o.order_status = 'ชำระเงินแล้ว';
    `;

    mysql.query(sql, (err, result) => {
        if (err) {
            console.error('Error fetching order summary:', err);
            return res.status(500).send('Error fetching order summary.');
        }

        // ส่งข้อมูลไปยังไฟล์ EJS
        res.render('orderSummary', { orders: result });
    });
});

module.exports = router;
