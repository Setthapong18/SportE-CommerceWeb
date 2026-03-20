const checkAuth = (req, res, next) => {
    // ตรวจสอบว่าเซสชันมีค่า loggedin เป็นจริงหรือไม่
    if (req.session.loggedin) {
        next(); // ถ้าผู้ใช้ล็อกอินอยู่ ให้ไปยังเส้นทางถัดไป
    } else {
        res.status(401).send('You must be logged in to access this resource.'); // ถ้ายังไม่ล็อกอินให้ส่งข้อความ
    }
};

module.exports = checkAuth;
