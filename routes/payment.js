var express = require('express');
var router = express.Router();
var mysql = require('../connect'); // ตรวจสอบให้แน่ใจว่านำเข้า mysql
const multer = require('multer'); // เพิ่ม Multer

// ตั้งค่า storage สำหรับ Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './SlipPayment'); // ชื่อโฟลเดอร์ที่คุณต้องการเก็บไฟล์
  },
  filename: function (req, file, cb) {
    const date = new Date();
    const timestamp = date.getTime(); // หาค่า timestamp ปัจจุบัน
    const fileExtension = file.originalname.split('.').pop(); // หานามสกุลของไฟล์
    const newFileName = `${timestamp}.${fileExtension}`;
    cb(null, newFileName);
  },
});

const upload = multer({ storage: storage });

// เส้นทางสำหรับการชำระเงินและการอัปโหลดสลิป
router.post('/payment/:customerID/:TotalAll', upload.single('SlipPayment'), (req, res) => {
  const { customerID, TotalAll } = req.params;

  // ตรวจสอบว่ามีการอัปโหลดไฟล์หรือไม่
  if (!req.file) {
    return res.status(400).send('Please upload a file.');
  }

  const slipFileName = req.file.filename; // ชื่อไฟล์ที่อัปโหลด
  console.log(req.body, req.file);

  // สร้างข้อมูลการชำระเงิน
  const paymentData = {
    TotalAll: TotalAll,
    PayName: req.body.PayName,
    SlipPayment: slipFileName,
    PayAddress: req.body.PayAddress,
    cus_id: customerID,
    PayTel: req.body.PayTel,
  };

  // SQL query สำหรับบันทึกการชำระเงิน
  const sql = 'INSERT INTO payment SET ?';
  mysql.query(sql, paymentData, (err, result) => {
    if (err) {
      console.error('Error inserting payment:', err);
      return res.status(500).send('Error inserting payment.');
    }

    console.log('Payment inserted:', result);

    // ดึง orderID จาก tb_order ที่เกี่ยวข้องกับ customerID
    const orderSql = 'SELECT orderID FROM tb_order WHERE cus_id = ? ORDER BY orderID DESC LIMIT 1';
    mysql.query(orderSql, [customerID], (err, orderResult) => {
      if (err) {
        console.error('Error fetching order ID:', err);
        return res.status(500).send('Error fetching order ID.');
      }

      if (orderResult.length === 0) {
        return res.status(404).send('Order not found for this customer.');
      }

      const orderID = orderResult[0].orderID;

      // อัปเดตข้อมูลใน tb_order และตั้งค่า order_status เป็น 1
      const updateOrderSql = 'UPDATE tb_order SET cus_name = ?, address = ?, telephone = ?, total_price = ?, order_status = 1 WHERE orderID = ?';
      const updateData = [req.body.PayName, req.body.PayAddress, req.body.PayTel, TotalAll, orderID];
      
      mysql.query(updateOrderSql, updateData, (err, updateResult) => {
        if (err) {
          console.error('Error updating order:', err);
          return res.status(500).send('Error updating order.');
        }

        console.log('Order updated:', updateResult);

        // เปลี่ยนเส้นทางไปยังหน้าใบเสร็จ พร้อมส่ง orderID
        res.redirect(`/receipt/${orderID}`);
      });
    });
  });
});

module.exports = router;
