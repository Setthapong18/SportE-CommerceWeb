const mysql = require('mysql');

// สร้างตัวแปร connection จาก object mysql เพื่อเชื่อมต่อกับฐานข้อมูล
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'dekdibbsfootballshop',
  password: '' // รหัสผ่าน (ถ้าไม่มีให้ปล่อยว่าง)
});

// เปิดการเชื่อมต่อกับ MySQL
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL: ' + err.stack);
    return;
  }
  console.log('Connected to MySQL as ID ' + connection.threadId);
});

module.exports = connection;
