var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var bodyParser = require('body-parser');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var loginRouter = require('./routes/login');
var registerRouter = require('./routes/register');
var adminRouter = require('./routes/admin');
var ordersRouter = require('./routes/orders');
var confirmOrderRouter = require('./routes/confirmOrder');
var paymentRouter = require('./routes/payment'); // เส้นทางสำหรับ payment (ตรวจสอบว่าชื่อถูกต้อง
var adminRegisterRouter = require('./routes/adminRegister');
var adminOrderRouter = require('./routes/adminOrder');
var adminProductsRouter = require('./routes/adminProducts');
var contactRouter = require('./routes/contact'); // นำเข้า contact.js
var serviceRouter = require('./routes/service'); // นำเข้า route สำหรับ service
var receiptRouter = require('./routes/receipt'); // นำเข้าเส้นทางสำหรับการแสดงใบเสร็จ
var orderSummaryRouter = require('./routes/orderSummary'); // เพิ่มเส้นทาง orderSummary
var paymentSummaryRouter = require('./routes/paymentSummary');
var adminLowstockRouter = require('./routes/adminLowstock'); // เพิ่มเส้นทาง orderSummary
var footballEquipmentRouter = require('./routes/footballEquipment'); // route สำหรับ Football Equipment
var footballbootsRouter = require('./routes/footballboots'); // นำเข้า router ของ football boots
var cancelOrderRouter = require('./routes/cancelOrder');
var uploadReceiptRouter = require('./routes/uploadReceipt');
var orderDetailRouter = require('./routes/orderDetail');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
    secret: 'n3hGoyhEmb', // คีย์ลับสำหรับเซสชัน
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // ตั้งเป็น true ถ้าคุณใช้ HTTPS
}));

app.use(session({
  secret: 'mXRU38Yk8o', // เปลี่ยนเป็นคีย์ที่ปลอดภัย
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // ถ้าใช้ HTTPS ให้ตั้งเป็น true
}));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static('uploads'));
// เสิร์ฟไฟล์ในโฟลเดอร์ uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/', loginRouter);
app.use('/', registerRouter);
app.use('/', adminRouter);
app.use('/', ordersRouter);
app.use('/', confirmOrderRouter);
app.use('/', paymentRouter); // เพิ่ม router สำหรับ payment
app.use('/', adminRegisterRouter);
app.use('/', adminOrderRouter);
app.use('/', adminProductsRouter);
app.use('/', adminLowstockRouter);
app.use('/', contactRouter); // ใช้ route ของ contact
app.use('/', serviceRouter); // ใช้ route ของ service
app.use('/', receiptRouter); // เพิ่ม router สำหรับ receipt
app.use('/', paymentSummaryRouter); // ใช้ router ที่เพิ่มใหม่ 
app.use('/', orderSummaryRouter); // ใช้ router ที่เพิ่มใหม่
app.use('/', footballEquipmentRouter); // route สำหรับ Football Equipment
app.use('/', footballbootsRouter); // ใช้งานเส้นทาง football boots
app.use('/', cancelOrderRouter);
app.use('/', uploadReceiptRouter);
app.use('/', orderDetailRouter);

app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
