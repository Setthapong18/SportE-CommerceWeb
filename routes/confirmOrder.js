var express = require('express');
var router = express.Router();
var mysql = require('../connect');

// เพิ่มข้อมูลในตาราง 
router.post('/confirmOrder/:customerID', (req, res) => {
  const data = req.body;
  console.log('Received data:', data);
  
  const { quantitys, ProductID, ProductPrice } = data;

  const quantities = Array.isArray(quantitys) ? quantitys : [quantitys];
  const productIDs = Array.isArray(ProductID) ? ProductID : [ProductID];
  const prices = Array.isArray(ProductPrice) ? ProductPrice : [ProductPrice];

  const customerID = req.params.customerID;

  let totalAll = 0;

  for (let i = 0; i < productIDs.length; i++) {
    const quantity = parseInt(quantities[i]);
    const price = parseFloat(prices[i]);

    if (!isNaN(quantity) && !isNaN(price)) {
      const subtotalPrice = quantity * price;
      totalAll += subtotalPrice;
    } else {
      return res.status(400).send('Invalid quantity or price');
    }
  }

  // ตรวจสอบว่ามี order ที่สถานะ Pending อยู่แล้วหรือไม่
  const checkOrderQuery = `
    SELECT * FROM tb_order 
    WHERE cus_id = ? AND order_status = 'P' LIMIT 1`;

  mysql.query(checkOrderQuery, [customerID], (err, result) => {
    if (err) {
      console.error('Error checking for existing order:', err);
      return res.status(500).send('Error checking for existing order');
    }

    if (result.length > 0) {
      // ถ้ามี order ที่สถานะ Pending ให้ทำการอัปเดตสถานะ
      const orderID = result[0].orderID;
      const updateOrderQuery = `
        UPDATE tb_order 
        SET total_price = ? 
        WHERE orderID = ?`;

      mysql.query(updateOrderQuery, [totalAll, orderID], (err, updateResult) => {
        if (err) {
          console.error('Error updating order:', err);
          return res.status(500).send('Error updating order');
        }

        console.log('Order updated:', updateResult);

        const promises = [];

        for (let i = 0; i < productIDs.length; i++) {
          const productId = productIDs[i];
          const quantity = parseInt(quantities[i]);
          const price = parseFloat(prices[i]);
          const subtotalPrice = quantity * price;

          const updateOrderDetailQuery = `
            UPDATE order_detail 
            SET orderQTY = ?, Total = orderPrice * ?
            WHERE orderID = ? AND pro_id = ?`;

          const values = [quantity, quantity, orderID, productId];
          
          const orderDetailPromise = new Promise((resolve, reject) => {
            mysql.query(updateOrderDetailQuery, values, (err, result) => {
              if (err) {
                reject(err);
              } else {
                resolve(result);
              }
            });
          });

          promises.push(orderDetailPromise);
        }

        // Execute all promises
        Promise.all(promises)
          .then(() => {
            // Redirect to the payment form with updated order details
            res.render('paymentForm', {
              totalAll: totalAll,
              customerID: customerID,
              productIDs: productIDs,
              quantities: quantities,
              prices: prices
            });
          })
          .catch(error => {
            res.status(500).send('Error processing orders.');
          });
      });

    } else {
      // ถ้าไม่มี order ที่สถานะ Pending ให้ทำการ insert ข้อมูลลงใน tb_order
      const insertOrderQuery = `
        INSERT INTO tb_order (cus_id, total_price, order_status)
        VALUES (?, ?, ?)`;

      mysql.query(insertOrderQuery, [customerID, totalAll, '1'], (err, orderResult) => {
        if (err) {
          console.error('Error inserting order:', err);
          return res.status(500).send('Error inserting order: ' + err);
        }

        const orderID = orderResult.insertId;
        const promises = [];

        // Insert order details for each product
        for (let i = 0; i < productIDs.length; i++) {
          const productId = productIDs[i];
          const quantity = parseInt(quantities[i]);
          const price = parseFloat(prices[i]);
          const subtotalPrice = quantity * price;

          const insertOrderDetailQuery = `
            INSERT INTO order_detail (orderID, pro_id, orderPrice, orderQTY, Total)
            VALUES (?, ?, ?, ?, ?)`;

          const values = [orderID, productId, price, quantity, subtotalPrice];

          const orderDetailPromise = new Promise((resolve, reject) => {
            mysql.query(insertOrderDetailQuery, values, (err) => {
              if (err) {
                reject(err);
              } else {
                resolve();
              }
            });
          });

          promises.push(orderDetailPromise);
        }

        // Execute all promises
        Promise.all(promises)
          .then(() => {
            // Redirect to the payment form with updated order details
            res.render('paymentForm', {
              totalAll: totalAll,
              customerID: customerID,
              productIDs: productIDs,
              quantities: quantities,
              prices: prices
            });
          })
          .catch(error => {
            res.status(500).send('Error processing orders.');
          });
      });
    }
  });
});

module.exports = router;
