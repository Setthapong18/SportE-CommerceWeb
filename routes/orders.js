var express = require('express');
var router = express.Router();
var mysql = require('../connect');

// Route สำหรับการทำคำสั่งซื้อ
router.post('/orders', (req, res) => {
  if (!req.body.productIDs || !req.body.productIDs.length) {
    return res.status(400).send('Product IDs are required.');
  }

  const productIDs = req.body.productIDs.split(',').map(Number);
  const totalPrice = req.body.totalPrice;
  const quantities = req.body.quantities ? req.body.quantities.split(',').map(Number) : [];

  // กำหนดจำนวนเริ่มต้นเป็น 1 ถ้าไม่มีการระบุ
  const finalQuantities = quantities.length > 0 ? quantities : productIDs.map(() => 1);

  if (!req.session.customerID) { 
    return res.status(401).send('You need to log in to place an order.');
  }

  const customerID = req.session.customerID;
  const customerName = req.session.name + ' ' + req.session.lastname;
  const customerAddress = req.session.address;
  const customerTel = req.session.telephone;

  // ตรวจสอบว่ามี order ที่สร้างไว้แล้วในสถานะ 'Pending' ก่อนการสร้างใหม่
  const checkOrderQuery = `
    SELECT * FROM tb_order
    WHERE cus_id = ? AND total_price = ? AND order_status = 'Pending' LIMIT 1
  `;

  mysql.query(checkOrderQuery, [customerID, totalPrice], (err, result) => {
    if (err) {
      return res.status(500).send('Error checking order: ' + err);
    }

    if (result.length > 0) {
      return res.status(400).send('Order already exists.');
    }

    // ถ้าไม่มีคำสั่งซื้อ 'Pending' ให้บันทึกคำสั่งซื้อใหม่
    const insertOrderQuery = `
      INSERT INTO tb_order (cus_id, cus_name, address, telephone, total_price, order_status)
      VALUES (?, ?, ?, ?, ?, 'Pending')
    `;

    mysql.query(insertOrderQuery, [customerID, customerName, customerAddress, customerTel, totalPrice], (err, result) => {
      if (err) {
        return res.status(500).send('Error inserting order: ' + err);
      }

      const orderID = result.insertId;

      // ดึงข้อมูลสินค้าที่ต้องการ
      var sql = 'SELECT pro_id, pro_name, price, image FROM products WHERE pro_id IN (?) AND amount > 0';
      mysql.query(sql, [productIDs], (err, productResults) => {
        if (err) {
          return res.status(500).send('Database error: ' + err);
        }

        if (productResults.length === 0) {
          return res.status(404).send('No products found or out of stock.');
        }

        // เริ่มสร้าง Promise สำหรับการบันทึกข้อมูลใน order_detail
        const promises = productResults.map((product, index) => {
          const quantity = finalQuantities[index]; // ใช้จำนวนที่ตั้งค่าเป็น 1 หรือค่าที่ระบุ
          const itemSubtotal = product.price * quantity;

          const insertOrderDetailQuery = `
            INSERT INTO order_detail (orderID, pro_id, orderPrice, orderQTY, Total)
            VALUES (?, ?, ?, ?, ?)
          `;
          
          const updateStockQuery = `
            UPDATE products
            SET amount = amount - ?
            WHERE pro_id = ?
          `;

          return new Promise((resolve, reject) => {
            mysql.query(insertOrderDetailQuery, [orderID, product.pro_id, product.price, quantity, itemSubtotal], (err) => {
              if (err) {
                return reject('Error inserting order detail: ' + err);
              }
              // อัปเดตจำนวนสินค้าคงคลัง
              mysql.query(updateStockQuery, [quantity, product.pro_id], (updateErr) => {
                if (updateErr) {
                  return reject('Error updating stock: ' + updateErr);
                }
                resolve();
              });
            });
          });
        });

        // เมื่อทุก Promise เสร็จสิ้น
        Promise.all(promises)
          .then(() => {
            res.render('ordersListForm', {
              products: productResults,
              customerID: customerID,
              quantitys: finalQuantities,
              subtotals: productResults.map((product, index) => product.price * finalQuantities[index]), // คำนวณ subtotal สำหรับแต่ละสินค้า
              total: productResults.reduce((sum, product, index) => sum + (product.price * finalQuantities[index]), 0) // คำนวณ total
            });
          })
          .catch(error => {
            res.status(500).send('Error processing orders: ' + error);
          });
      });
    });
  });
});

module.exports = router;
