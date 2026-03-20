# ⚽ Dekdibbs Football Store

> ระบบร้านค้าออนไลน์สำหรับขายเสื้อฟุตบอลและรองเท้าสตั๊ด พร้อมระบบจัดการหลังร้านสำหรับ Admin

---

## 📋 ภาพรวมโปรเจค

**Dekdibbs Football Store** คือเว็บแอปพลิเคชัน E-Commerce แบบ Full-Stack สำหรับจำหน่ายอุปกรณ์ฟุตบอล ได้แก่ **เสื้อฟุตบอล** (Jersey) และ **รองเท้าสตั๊ด** (Football Boots) โดยรองรับทั้งฝั่งลูกค้า (Customer) และฝั่งแอดมิน (Admin) ในระบบเดียวกัน

---

## 🛠️ Tech Stack

| เทคโนโลยี | รายละเอียด |
|---|---|
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Template Engine** | EJS (Embedded JavaScript) |
| **Database** | MySQL / MariaDB |
| **Authentication** | Express-Session + Bcrypt |
| **File Upload** | Multer |
| **Frontend** | Bootstrap + Custom CSS |

---

## ✨ ฟีเจอร์หลัก

### 🛒 ฝั่งลูกค้า (Customer)
- **สมัครสมาชิก / เข้าสู่ระบบ** — ระบบลงทะเบียนและ Login ด้วย Session
- **ดูสินค้า** — เรียกดูสินค้าแยกตามหมวดหมู่ (เสื้อฟุตบอล, รองเท้าสตั๊ด)
- **ค้นหาสินค้า** — ค้นหาสินค้าจากชื่อหรือรายละเอียด
- **สั่งซื้อสินค้า** — เพิ่มสินค้าลงตะกร้าและยืนยันคำสั่งซื้อ
- **ชำระเงิน** — อัปโหลดสลิปการโอนเงินผ่านระบบ
- **ดูใบเสร็จ** — ตรวจสอบรายละเอียดคำสั่งซื้อและใบเสร็จ
- **ยกเลิกคำสั่งซื้อ** — ยกเลิกออร์เดอร์ที่ยังไม่ได้ชำระ
- **ติดต่อร้าน / บริการ** — หน้าข้อมูลติดต่อและบริการของร้าน

### 🔧 ฝั่งแอดมิน (Admin)
- **แดชบอร์ดแอดมิน** — หน้ารวมการจัดการระบบ
- **จัดการสินค้า** — เพิ่ม / แก้ไข / ลบ สินค้าพร้อมรูปภาพ
- **จัดการคำสั่งซื้อ** — ดูและอัปเดตสถานะออร์เดอร์
- **จัดการสมาชิก** — ดูข้อมูลลูกค้าที่สมัครในระบบ
- **แจ้งเตือนสินค้าใกล้หมด** — ระบบแจ้งสินค้า Low Stock
- **สรุปยอดชำระ** — ดูสรุปการชำระเงินและสลิป

---

## 🗄️ โครงสร้างฐานข้อมูล

ฐานข้อมูล `dekdibbsfootballshop` ประกอบด้วย **7 ตาราง**:

| ตาราง | คำอธิบาย |
|---|---|
| `tb_customer` | ข้อมูลลูกค้า (ชื่อ, ที่อยู่, เบอร์โทร, username, password) |
| `tb_admin` | ข้อมูลแอดมิน |
| `tb_order` | คำสั่งซื้อ (หมายเลขออร์เดอร์, สถานะ, ราคารวม) |
| `order_detail` | รายละเอียดสินค้าในแต่ละออร์เดอร์ |
| `products` | ข้อมูลสินค้า (ชื่อ, ราคา, จำนวน, รูปภาพ) |
| `payment` | ข้อมูลการชำระเงินและสลิป |
| `type` | ประเภทสินค้า (เช่น เสื้อ, รองเท้า) |
| `log_admin` | บันทึกการเข้าสู่ระบบของแอดมิน |

---

## 📁 โครงสร้างไฟล์

```
app/
├── app.js                    # ไฟล์หลัก — ตั้งค่า Express, Middleware, Routes
├── connect.js                # เชื่อมต่อ MySQL Database
├── dekdibbsfootballshop.sql  # SQL Schema พร้อมข้อมูลตัวอย่าง
├── package.json              # Dependencies ของโปรเจค
│
├── routes/                   # Route handlers ทั้งหมด
│   ├── index.js              # หน้าแรก
│   ├── login.js              # เข้าสู่ระบบ
│   ├── register.js           # สมัครสมาชิก
│   ├── admin.js              # แดชบอร์ดแอดมิน
│   ├── adminProducts.js      # จัดการสินค้า
│   ├── adminOrder.js         # จัดการคำสั่งซื้อ
│   ├── adminRegister.js      # จัดการสมาชิก
│   ├── adminLowstock.js      # แจ้งเตือนสินค้าใกล้หมด
│   ├── orders.js             # ระบบคำสั่งซื้อ
│   ├── confirmOrder.js       # ยืนยันคำสั่งซื้อ
│   ├── cancelOrder.js        # ยกเลิกคำสั่งซื้อ
│   ├── payment.js            # ระบบชำระเงิน
│   ├── paymentSummary.js     # สรุปการชำระ
│   ├── receipt.js            # ใบเสร็จ
│   ├── uploadReceipt.js      # อัปโหลดใบเสร็จ
│   ├── footballEquipment.js  # หน้าสินค้าเสื้อฟุตบอล
│   ├── footballboots.js      # หน้าสินค้ารองเท้าสตั๊ด
│   ├── contact.js            # หน้าติดต่อ
│   └── service.js            # หน้าบริการ
│
├── views/                    # EJS Templates (UI)
│   ├── index.ejs             # หน้าแรก
│   ├── loginForm.ejs         # ฟอร์มเข้าสู่ระบบ
│   ├── registerForm.ejs      # ฟอร์มสมัครสมาชิก
│   ├── adminsForm.ejs        # แดชบอร์ดแอดมิน
│   ├── productsForm.ejs      # แสดงสินค้า
│   ├── paymentForm.ejs       # ฟอร์มชำระเงิน
│   ├── receiptForm.ejs       # ใบเสร็จ
│   └── ...                   # และอื่น ๆ
│
├── middleware/                # Authentication Middleware
│   ├── checkAuth.js          # ตรวจสอบสิทธิ์ลูกค้า
│   └── checkAdmin.js         # ตรวจสอบสิทธิ์แอดมิน
│
├── public/                   # Static Files
│   ├── Boostrap/             # Bootstrap CSS/JS
│   ├── adminDashbord/        # Assets สำหรับหน้าแอดมิน
│   ├── images/               # รูปภาพ
│   └── stylesheets/          # CSS
│
├── uploads/                  # ไฟล์ที่อัปโหลด (รูปสินค้า, สลิป)
└── SlipPayment/              # สลิปการชำระเงิน
```

---

## 🚀 วิธีติดตั้งและรันโปรเจค

### ข้อกำหนดเบื้องต้น (Prerequisites)
- **Node.js** (v14 ขึ้นไป)
- **MySQL** หรือ **MariaDB** (แนะนำใช้ XAMPP)

### ขั้นตอนการติดตั้ง

1. **Clone หรือดาวน์โหลดโปรเจค**

2. **ติดตั้ง Dependencies**
   ```bash
   cd app
   npm install
   ```

3. **สร้างฐานข้อมูล**
   - เปิด phpMyAdmin หรือ MySQL Client
   - สร้างฐานข้อมูลชื่อ `dekdibbsfootballshop`
   - Import ไฟล์ `dekdibbsfootballshop.sql`

4. **ตั้งค่าการเชื่อมต่อฐานข้อมูล** (แก้ไขที่ `connect.js` ถ้าจำเป็น)
   ```js
   const connection = mysql.createConnection({
     host: 'localhost',
     user: 'root',
     database: 'dekdibbsfootballshop',
     password: '' // ใส่รหัสผ่าน MySQL ถ้ามี
   });
   ```

5. **รันเซิร์ฟเวอร์**
   ```bash
   npm start
   ```

6. **เปิดเว็บเบราว์เซอร์** ไปที่ `http://localhost:3000`

---

## 👥 บัญชีทดสอบ

| ประเภท | Username | Password |
|---|---|---|
| Admin | `Dekdibbs` | `1234` |
| Customer | `Dekdibbs555` | `1234` |

---

## 📝 หมายเหตุ
- โปรเจคนี้พัฒนาเพื่อการเรียนรู้และเป็นโปรเจคในรายวิชา
- ใช้ร่วมกับ **XAMPP** (Apache + MySQL) เป็นหลัก
- รองรับการอัปโหลดรูปสินค้าและสลิปชำระเงินผ่าน **Multer**
