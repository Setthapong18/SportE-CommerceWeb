const express = require('express');
const connection = require('../connect');
const checkAdmin = require('../middleware/checkAdmin'); // นำเข้า middleware
const checkAuth = require('../middleware/checkAuth');
const router = express.Router();

// Route สำหรับแสดงฟอร์มการลงทะเบียนผู้ดูแลระบบ
router.get('/admin/register', checkAdmin, (req, res) => {
    res.render('adminRegister'); // สร้างไฟล์วิวใหม่สำหรับฟอร์มการลงทะเบียน
});

// Route สำหรับจัดการการลงทะเบียนผู้ดูแลระบบ
router.post('/admin/register', (req, res) => {
    const { name, lastname, telephone, username, password } = req.body;

    // ตรวจสอบความถูกต้องของข้อมูล
    if (!username || !password || !name || !lastname || !telephone) {
        return res.status(400).send('จำเป็นต้องระบุชื่อ, นามสกุล, เบอร์โทรศัพท์, ชื่อผู้ใช้ และรหัสผ่าน');
    }

    // ตรวจสอบว่ามี username นี้อยู่แล้วในฐานข้อมูลหรือไม่
    const checkUsernameSql = 'SELECT * FROM tb_admin WHERE username = ?';
    connection.query(checkUsernameSql, [username], (error, results) => {
        if (error) {
            console.error('เกิดข้อผิดพลาดที่ฐานข้อมูล:', error);
            return res.status(500).send('เกิดข้อผิดพลาดในการตรวจสอบผู้ใช้');
        }

        if (results.length > 0) {
            return res.status(400).send('ชื่อผู้ใช้นี้มีอยู่แล้วในระบบ');
        }

        // SQL สำหรับการเพิ่มข้อมูลลงใน tb_admin
        const sql = 'INSERT INTO tb_admin (name, lastname, telephone, username, password) VALUES (?, ?, ?, ?, ?)';
        connection.query(sql, [name, lastname, telephone, username, password], (error, results) => {
            if (error) {
                console.error('เกิดข้อผิดพลาดที่ฐานข้อมูล:', error);
                return res.status(500).send('เกิดข้อผิดพลาดในการลงทะเบียนผู้ดูแลระบบ');
            }

            // แสดงผลแจ้งเตือนและเปลี่ยนเส้นทาง
            res.send(`
                <script>
                    alert('ลงทะเบียนผู้ดูแลระบบสำเร็จ');
                    window.location.href = '/admins_auth/adminsForm'; // เปลี่ยนเส้นทางไปยังหน้าผู้ดูแลระบบ
                </script>
            `);
        });
    });
});

// Route เพื่อดึงข้อมูลผู้ใช้
router.get('/admin/users', checkAuth, (req, res) => {
    const sql = 'SELECT * FROM tb_customer'; // SQL สำหรับดึงข้อมูลจาก customer_member
    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }
        // เรนเดอร์ฟอร์มของผู้ใช้พร้อมข้อมูลผู้ใช้
        res.render('useradminFrom', { users: results }); // เปลี่ยนเป็น userForm
    });
});


module.exports = router;
