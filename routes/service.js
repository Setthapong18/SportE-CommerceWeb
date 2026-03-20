const express = require('express');
const router = express.Router();

// เส้นทางสำหรับหน้า Service
router.get('/service', (req, res) => {
    res.render('service');  // แสดงไฟล์ service.ejs
});

module.exports = router;
