const express = require('express');
const router = express.Router();

// เส้นทางสำหรับหน้า Contact
router.get('/contact', (req, res) => {
    res.render('contact');  // แสดงไฟล์ contact.ejs
});

module.exports = router;
