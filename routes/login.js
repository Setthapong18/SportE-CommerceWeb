const connection = require('../connect');
const express = require('express');
const router = express.Router();

// Route การตรวจสอบสิทธิ์
router.post('/auth', function (request, response) {
    const username = request.body.username;
    const password = request.body.password;

    if (username && password) {
        // ตรวจสอบในตาราง tb_admin ก่อน
        connection.query('SELECT * FROM tb_admin WHERE username = ? AND password = ?', [username, password], function (adminError, adminResults) {
            if (adminError) {
                console.error('เกิดข้อผิดพลาดที่ฐานข้อมูล:', adminError);
                return response.status(500).send('เกิดข้อผิดพลาดที่ฐานข้อมูล');
            }

            if (adminResults.length > 0) {
                // เก็บข้อมูลผู้ดูแลระบบลงใน session
                request.session.loggedin = true;
                request.session.adminID = adminResults[0].adminID;
                request.session.username = adminResults[0].username; // เก็บ username เพื่อใช้อ้างอิงในหน้าอื่น ๆ

                // บันทึก log สำหรับผู้ดูแลระบบ
                const logAdminData = {
                    username: username,
                    login_time: new Date(), // วันที่และเวลาปัจจุบัน
                    user_type: 'admin'
                };
                connection.query('INSERT INTO log_admin SET ?', logAdminData, (logError) => {
                    if (logError) {
                        console.error('Error inserting admin log:', logError);
                    }
                });

                // ส่งไปยังหน้า admin
                response.redirect('/admins_auth/adminsForm');
            } else {
                // หากไม่พบใน tb_admin ให้ตรวจสอบใน tb_customer
                connection.query('SELECT * FROM tb_customer WHERE username = ? AND password = ?', [username, password], function (custError, custResults) {
                    if (custError) {
                        console.error('เกิดข้อผิดพลาดที่ฐานข้อมูล:', custError);
                        return response.status(500).send('เกิดข้อผิดพลาดที่ฐานข้อมูล');
                    }

                    if (custResults.length > 0) {
                        // เก็บข้อมูลลูกค้าลงใน session
                        request.session.loggedin = true;
                        request.session.customerID = custResults[0].id; // เก็บรหัสสมาชิกลงใน session ใช้ id
                        request.session.name = custResults[0].name; // เก็บชื่อ
                        request.session.lastname = custResults[0].lastname; // เก็บนามสกุล
                        request.session.username = custResults[0].username; // เก็บ username
                        request.session.address = custResults[0].address; // เก็บที่อยู่
                        request.session.telephone = custResults[0].telephone; // เก็บเบอร์โทรศัพท์

                        // ส่งไปยังหน้า product สำหรับลูกค้า
                        response.redirect('/customers_auth/login/productsForm/' + custResults[0].id); // ใช้ id ของลูกค้าในการกำหนดเส้นทาง
                    } else {
                        // แจ้งเตือนเมื่อชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง
                        response.send(`
                          <script>
                              alert('ชื่อผู้ใช้และ/หรือรหัสผ่านไม่ถูกต้อง!');
                              window.location.href = '/loginForm'; // เปลี่ยนเส้นทางไปยังหน้า login
                          </script>
                        `);
                    }
                });
            }
        });
    } else {
        response.send('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน!');
    }
});

// Route หน้าแรก
router.get('/', function (req, res) {
    res.render('index', { title: 'Express' }); // เรนเดอร์หน้าแรก
});

module.exports = router; // ส่งออก router
