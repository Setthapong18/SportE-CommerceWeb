const connection = require('../connect'); // นำเข้าการเชื่อมต่อฐานข้อมูล

const checkAdmin = (req, res, next) => {
    // ตรวจสอบว่าเซสชันมีข้อมูลผู้ใช้และเป็น admin หรือไม่
    if (req.session.loggedin) {
        const username = req.session.username; // ดึงชื่อผู้ใช้จากเซสชัน
        // ตรวจสอบในฐานข้อมูลว่าเป็น admin หรือไม่
        const sql = 'SELECT * FROM tb_admin WHERE username = ?'; // ลบ userType ออก

        connection.query(sql, [username], (err, results) => {
            if (err) {
                return res.status(500).send('Database error: ' + err);
            }
            // ตรวจสอบว่าพบผู้ใช้ในฐานข้อมูลหรือไม่
            if (results.length > 0) {
                // หากพบให้ดำเนินการต่อ
                return next();
            } else {
                // ถ้าไม่พบให้ส่งข้อความผิดพลาด
                return res.status(403).send('You must be logged in as an admin to access this resource.');
            }
        });
    } else {
        res.status(403).send('You must be logged in to access this resource.'); // ไม่อนุญาตให้เข้าถึง
    }
};

module.exports = checkAdmin;
