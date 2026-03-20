const express = require('express');
const router = express.Router();
const mysql = require('../connect');
const multer = require('multer');
const path = require('path');

// กำหนด storage สำหรับจัดเก็บรูปภาพ
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // โฟลเดอร์ที่เก็บรูปภาพ
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // ชื่อไฟล์ที่ไม่ซ้ำกัน
  }
});

// ฟิลเตอร์ตรวจสอบไฟล์รูปภาพ
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPG, JPEG, and PNG are allowed.'));
  }
};

// ใช้ multer สำหรับการอัปโหลด
const upload = multer({
  storage: storage,
  fileFilter: fileFilter
});

// ดึงข้อมูลในตารางมาแสดงในหน้า authurize ของ admin  
router.get('/admins_auth/adminsForm', function (req, res, next) {
  var sql = 'SELECT * FROM products';
  mysql.query(sql, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.render('adminsForm', { items: result });
    }
  });
});


// ดึงข้อมูลในตารางขึ้นมาแสดงในหน้า authurize ของ customer สำหรับลูกค้าที่ลงทะเบียนแล้ว  
router.get('/customers_auth/login/productsForm/:customerID', function(req, res, next) {
  const customerID = req.params.customerID;
  var sql = 'SELECT * FROM products';
  mysql.query(sql, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.render('customerAuthForm', { items: result, customerID: customerID });
    }
  });
});

// เพิ่มข้อมูลในตาราง (เพิ่มรูปภาพ)
router.post('/insert', upload.single('ProductImage'), (req, res) => {
  const productName = req.body.ProductName;
  const productDetail = req.body.ProductDetail; // รายละเอียดสินค้า
  const typeId = req.body.TypeId; // ประเภทสินค้า
  const productPrice = req.body.ProductPrice;
  const amount = req.body.Amount; // จำนวนสินค้า
  const productImage = req.file.filename; // ชื่อไฟล์รูปภาพ

  var sql = 'INSERT INTO products (pro_name, detail, type_id, price, amount, image) VALUES (?, ?, ?, ?, ?, ?)';
  mysql.query(sql, [productName, productDetail, typeId, productPrice, amount, productImage], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.redirect('/admins_auth/adminsForm');
    }
  });
});

// แก้ไขข้อมูลสินค้า
router.get('/edit/:pro_id', (req, res) => {
  var sql = 'SELECT * FROM products WHERE pro_id = ?';
  mysql.query(sql, [req.params.pro_id], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.render('updateForm', { data: result[0] });
    }
  });
});

router.post('/edit/:pro_id', upload.single('ProductImage'), (req, res) => {
  const productID = req.params.pro_id;
  const productName = req.body.ProductName;
  const productDetail = req.body.ProductDetail; // รายละเอียดสินค้า
  const typeId = req.body.TypeId; // ประเภทสินค้า
  const productPrice = req.body.ProductPrice;
  const unitsInStock = req.body.UnitsInStock;

  let productImage = req.body.oldImage;
  if (req.file) {
    productImage = req.file.filename;
  }

  const sql = 'UPDATE products SET pro_name = ?, detail = ?, type_id = ?, price = ?, amount = ?, image = ? WHERE pro_id = ?';
  mysql.query(sql, [productName, productDetail, typeId, productPrice, unitsInStock, productImage, productID], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.redirect('/admins_auth/adminsForm');
    }
  });
});


// ค้นหาข้อมูลรายการสินค้า
router.get('/searching', (req, res) => {
  var sname = req.query.q;
  var sql = "SELECT * FROM products WHERE pro_name LIKE '%" + sname + "%'";
  mysql.query(sql, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.render('searchingForm', { items: result });
    }
  });
});

// ลบข้อมูลสินค้าในตาราง
router.get('/delete/:pro_id', (req, res) => {
  var sql = 'DELETE FROM products WHERE pro_id = ?';
  var id = req.params.pro_id;

  mysql.query(sql, id, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.redirect('/admins_auth/adminsForm');
    }
  });
});

// เส้นทางสำหรับ Logout
router.get('/logout', (req, res) => {
  // ลบเซสชันผู้ใช้
  req.session.destroy((err) => {
      if (err) {
          return res.redirect('/');
      }
      // เปลี่ยนเส้นทางไปยังหน้าเข้าสู่ระบบหรือหน้าแรก
      res.redirect('/login');
  });
});


module.exports = router;
