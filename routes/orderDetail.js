var express = require('express');
var router = express.Router();
var mysql = require('../connect');

// เส้นทางสำหรับการแสดงรายละเอียดคำสั่งซื้อ
router.get('/orderDetail/:orderID', (req, res) => { // ใช้ :orderID เพื่อรับค่าจาก URL
  const orderID = req.params.orderID;

  console.log("Received orderID:", orderID); // ตรวจสอบ orderID ที่ได้รับจาก URL

  // Query ข้อมูลคำสั่งซื้อจากตาราง order_detail
  const orderDetailQuery = `
    SELECT 
      order_detail.pro_id, 
      products.pro_name, 
      products.image, 
      order_detail.orderPrice, 
      order_detail.orderQTY, 
      order_detail.Total 
    FROM order_detail 
    INNER JOIN products ON order_detail.pro_id = products.pro_id 
    WHERE order_detail.orderID = ?`;

  mysql.query(orderDetailQuery, [orderID], (err, results) => {
    if (err) {
      console.error('Error fetching order details:', err);
      return res.status(500).send('Error fetching order details.');
    }

    console.log("Query results:", results); // ตรวจสอบผลลัพธ์จาก query

    if (results.length === 0) {
      return res.status(404).send('Order details not found.');
    }

    // ดึงราคารวมทั้งหมด
    const totalSum = results.reduce((sum, row) => sum + row.Total, 0);

    // ส่งข้อมูลคำสั่งซื้อไปยังหน้าจอแสดงผล (เช่น orderDetail.ejs หรือไฟล์ HTML)
    res.render('orderDetail', {
      orderID: orderID,
      orderDetails: results,
      sumTotal: totalSum
    });
  });
});

module.exports = router;
