const express = require('express');
const router = express.Router();
const connection = require('../connect');

router.get('/receipt/:orderId', (req, res) => {
    const orderId = req.params.orderId;
    console.log('Fetching order with orderID:', orderId); // Log orderID

    // ดึงข้อมูล order จาก tb_order
    const orderSql = 'SELECT * FROM tb_order WHERE orderID = ?';
    connection.query(orderSql, [orderId], (error, orderResult) => {
        if (error) {
            console.error('Error fetching order:', error);
            return res.status(500).send('Error fetching order.');
        }

        if (orderResult.length === 0) {
            console.warn('Order not found for orderID:', orderId);
            return res.status(404).send('Order not found.');
        }

        const orderData = orderResult[0];

        // ดึงรายละเอียดสินค้าในคำสั่งซื้อ
        const detailSql = `
            SELECT d.pro_id, p.pro_name, d.orderPrice, d.orderQTY, d.Total
            FROM order_detail d
            INNER JOIN products p ON d.pro_id = p.pro_id
            WHERE d.orderID = ?`;

        connection.query(detailSql, [orderId], (error, detailResults) => {
            if (error) {
                console.error('Error fetching order details:', error);
                return res.status(500).send('Error fetching order details.');
            }

            console.log('Detail Results:', detailResults); // Log ข้อมูลเพื่อดูว่าจำนวนสินค้า (orderQTY) ถูกต้องหรือไม่

            let totalPrice = 0;
            detailResults.forEach((detail) => {
                detail.Total = detail.orderPrice * detail.orderQTY; // คำนวณ Total ใหม่ให้ตรงกับ orderQTY ที่ถูกต้อง
                totalPrice += detail.Total; // คำนวณราคารวมทั้งหมด
            });

            console.log('Total Price:', totalPrice); // Log ค่า total price ที่คำนวณได้

            // ดึงข้อมูลการชำระเงินจากตาราง payment โดยใช้ cus_id จาก orderData
            const paymentSql = 'SELECT * FROM payment WHERE cus_id = ? ORDER BY paymentID DESC LIMIT 1';
            connection.query(paymentSql, [orderData.cus_id], (paymentError, paymentResults) => {
                if (paymentError) {
                    console.error('Error fetching payment:', paymentError);
                    return res.status(500).send('Error fetching payment.');
                }

                if (paymentResults.length === 0) {
                    console.warn('Payment not found for customer:', orderData.cus_id);
                    return res.status(404).send('Payment not found.');
                }

                const paymentData = paymentResults[0];

                // ทำลาย session หลังจากการแสดงใบเสร็จ
                req.session.destroy((err) => {
                    if (err) {
                        console.error('Error destroying session:', err);
                    }

                    // Render ข้อมูลไปยัง receiptForm.ejs
                    res.render('receiptForm', {
                        order: orderData,
                        details: detailResults,
                        totalPrice: totalPrice, // ใช้ราคารวมที่คำนวณใหม่
                        payment: paymentData // ส่งข้อมูลการชำระเงินไปด้วย
                    });
                });
            });
        });
    });
});


module.exports = router;
