var express = require('express');
var router = express.Router();
var mysql = require('../connect');

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* GET customer authentication form */
router.get('/loginForm', (req, res) => {
    const user = req.session.user || null; // ตรวจสอบให้แน่ใจว่ามีการเก็บข้อมูลผู้ใช้ในเซสชัน
    res.render('customerAuthForm', { user }); // ส่งตัวแปร user ไปยังเทมเพต
});

module.exports = router;
