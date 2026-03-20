var express = require('express');
var mysql = require('../connect'); // ตรวจสอบเส้นทางให้แน่ใจว่าไปยังไฟล์ที่เชื่อมต่อกับฐานข้อมูลถูกต้อง
var router = express.Router();

// Registration route
router.post('/register', (req, res) => {
  // ข้อมูลสำหรับบันทึกลงในตารางใหม่
  var data = {
    name: req.body.name,
    lastname: req.body.lastname,
    address: req.body.address,
    telephone: req.body.telephone,
    username: req.body.username,
    password: req.body.password  // ควรใช้การเข้ารหัสรหัสผ่านเช่น bcrypt ก่อนบันทึก
  };

  // บันทึกข้อมูลลงในตารางใหม่
  var sql = 'INSERT INTO tb_customer SET ?';  // เปลี่ยน your_table_name ให้เป็นชื่อจริงของตาราง เช่น 'users'
  mysql.query(sql, data, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(`
        <script>
          alert('บันทึกข้อมูลสำเร็จ');
          window.location.href = '/loginForm'; // เปลี่ยนเส้นทางไปยังหน้า login
        </script>
      `);
    }
  });
});

module.exports = router;
