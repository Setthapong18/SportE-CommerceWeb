-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 16, 2024 at 08:31 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dekdibbsfootballshop`
--

-- --------------------------------------------------------

--
-- Table structure for table `log_admin`
--

CREATE TABLE `log_admin` (
  `id` int(11) NOT NULL,
  `username` varchar(255) DEFAULT NULL,
  `login_time` datetime DEFAULT current_timestamp(),
  `user_type` enum('admin','customer') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `log_admin`
--

INSERT INTO `log_admin` (`id`, `username`, `login_time`, `user_type`) VALUES
(1, 'Dekdibbs', '2024-10-17 01:30:18', 'admin');

-- --------------------------------------------------------

--
-- Table structure for table `order_detail`
--

CREATE TABLE `order_detail` (
  `id` int(11) NOT NULL COMMENT 'ลำดับที่',
  `orderID` int(10) UNSIGNED ZEROFILL NOT NULL COMMENT 'เลขใบสั่งซื้อ',
  `pro_id` int(10) UNSIGNED ZEROFILL NOT NULL COMMENT 'รหัสสินค้า',
  `orderPrice` float NOT NULL COMMENT 'ราคาสินค้า',
  `orderQTY` int(11) NOT NULL COMMENT 'จำนวนที่สั่งซื้อ',
  `Total` float NOT NULL COMMENT 'ราคารวม'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `order_detail`
--

INSERT INTO `order_detail` (`id`, `orderID`, `pro_id`, `orderPrice`, `orderQTY`, `Total`) VALUES
(1, 0000000001, 0012321417, 4600, 5, 23000),
(2, 0000000001, 0012321418, 4600, 6, 27600),
(3, 0000000002, 0012321423, 6500, 4, 26000),
(4, 0000000002, 0012321424, 7500, 4, 30000),
(5, 0000000002, 0012321425, 7500, 2, 15000),
(6, 0000000002, 0012321426, 7000, 3, 21000),
(7, 0000000003, 0012321423, 6500, 1, 6500),
(8, 0000000003, 0012321424, 7500, 1, 7500),
(9, 0000000004, 0012321421, 4600, 2, 9200),
(10, 0000000004, 0012321422, 4000, 1, 4000);

-- --------------------------------------------------------

--
-- Table structure for table `payment`
--

CREATE TABLE `payment` (
  `PaymentID` int(20) NOT NULL,
  `TotalAll` int(11) NOT NULL,
  `PayName` varchar(20) NOT NULL,
  `SlipPayment` varchar(20) NOT NULL,
  `PayAddress` text NOT NULL,
  `cus_id` int(11) NOT NULL,
  `PayTel` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `payment`
--

INSERT INTO `payment` (`PaymentID`, `TotalAll`, `PayName`, `SlipPayment`, `PayAddress`, `cus_id`, `PayTel`) VALUES
(1, 50600, 'asdasda', '1729103323693.jpg', 'dsa', 16, 'dasd'),
(2, 92000, 'asda', '1729103346291.jpg', 'sad', 16, 'sad'),
(3, 14000, 'asdas', '1729103357136.jpg', 'd', 18, 'asasdd'),
(4, 13200, 'asdasd', '1729103371893.jpg', 'asd', 18, 'asd');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `pro_id` int(6) UNSIGNED ZEROFILL NOT NULL COMMENT 'รหัสสินค้า',
  `pro_name` varchar(75) NOT NULL COMMENT 'ชื่อสินค้า',
  `detail` varchar(1000) NOT NULL COMMENT 'รายละเอียด',
  `type_id` int(3) UNSIGNED ZEROFILL NOT NULL COMMENT 'รหัสประเภทสินค้า',
  `price` float NOT NULL COMMENT 'ราคา',
  `amount` int(11) NOT NULL COMMENT 'จำนวนสินค้า',
  `image` varchar(50) NOT NULL COMMENT 'รูปภาพ'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`pro_id`, `pro_name`, `detail`, `type_id`, `price`, `amount`, `image`) VALUES
(12321417, 'ADIDAS MANCHESTER UNITED', 'ADIDAS MANCHESTER UNITED 2024/2025 HOME PLAYER JERSEY - MUFC RED/BRIGHT RED', 001, 4600, 977, '1729021199026.png'),
(12321418, 'ADIDAS MANCHESTER ', 'ADIDAS MANCHESTER UNITED 2024/2025 AWAY PLAYER JERSEY - NIGHT INDIGO', 001, 4600, 11921, '1729021263179.png'),
(12321419, 'NIKE LIVERPOOL ', 'NIKE LIVERPOOL 2024/2025 HOME PLAYER JERSEY - GYM RED/WHITE/CHROME YELLOW', 001, 4601, 1249, '1729021638268.png'),
(12321420, 'NIKE LIVERPOOL PLAYER', 'NIKE LIVERPOOL 2024/2025 THIRD PLAYER JERSEY - WHITE/PURE PLATINUM/BLACK/GLOBAL RED', 001, 4600, 1953, '1729021729289.png'),
(12321421, 'ADIDAS ARSENAL  PLAYER', '1ADIDAS ARSENAL 2024/2025 HOME PLAYER JERSEY - BETTER SCARLET/WHITE', 001, 4600, 14998, '1729021929916.png'),
(12321422, 'ADIDAS ARSENAL PLAYER', 'ADIDAS ARSENAL 2024/2025 AWAY PLAYER JERSEY - BLACK', 001, 4000, 4994, '1729022008670.png'),
(12321423, 'Puma Future Ultimate FG/AG', 'เป็นรองเท้าฟุตบอลที่ออกแบบมาสำหรับพื้นสนามหญ้าธรรมชาติและหญ้าเทียม (FG/AG)', 002, 6500, 1097, '1729022202829.png'),
(12321424, 'Puma Ultra Ultimate FG/AG (Signature Edition by Neymar)', 'ออกแบบเพื่อความเร็ว มีน้ำหนักเบามาก พื้นรองเท้าทำจากวัสดุที่ช่วยเพิ่มการยึดเกาะ', 002, 7500, 9121, '1729022239667.png'),
(12321425, 'Puma Ultra Ultimate FG/AG (Special Edition)', 'วัสดุพื้นรองเท้าและด้านบนถูกพัฒนามาเพื่อความเบาและการควบคุมบอลดีเยี่ยม', 002, 7500, 233210, '1729022272435.png'),
(12321426, 'Puma Ultra Ultimate FG/AG (Purple Edition)', 'รองเท้ารุ่นสีม่วงน้ำเงินเน้นการเคลื่อนไหวอย่างรวดเร็ว เหมาะสำหรับพื้นสนามหญ้าธรรมชาติและหญ้าเทียม', 002, 7000, 203230, '1729022312104.png');

-- --------------------------------------------------------

--
-- Table structure for table `tb_admin`
--

CREATE TABLE `tb_admin` (
  `id` int(6) UNSIGNED ZEROFILL NOT NULL COMMENT 'รหัส ADMIN',
  `name` varchar(30) NOT NULL COMMENT 'ชื่อ ADMIN',
  `lastname` varchar(30) NOT NULL COMMENT 'นามสกุล ADMIN',
  `telephone` int(10) NOT NULL COMMENT 'เบอร์โทรศัพท์ ADMIN',
  `username` varchar(30) NOT NULL COMMENT 'Username ADMIN',
  `password` varchar(128) NOT NULL COMMENT 'Password ADMIN'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `tb_admin`
--

INSERT INTO `tb_admin` (`id`, `name`, `lastname`, `telephone`, `username`, `password`) VALUES
(000003, 'Meaw', 'Meaw', 1234567890, 'Dekdibbs', '1234'),
(000004, 'Meaw', 'Majaa', 2147483647, 'Dekdibbs1', '1234');

-- --------------------------------------------------------

--
-- Table structure for table `tb_customer`
--

CREATE TABLE `tb_customer` (
  `id` int(3) UNSIGNED ZEROFILL NOT NULL COMMENT 'รหัสสมาชิก',
  `name` varchar(30) NOT NULL COMMENT 'ชื่อ',
  `lastname` varchar(30) NOT NULL COMMENT 'นามสกุล',
  `address` varchar(75) NOT NULL COMMENT 'ที่อยู่',
  `telephone` int(10) NOT NULL COMMENT 'เบอร์โทรศัพท์',
  `username` varchar(25) NOT NULL COMMENT 'Username',
  `password` varchar(128) NOT NULL COMMENT 'รหัสผ่าน'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `tb_customer`
--

INSERT INTO `tb_customer` (`id`, `name`, `lastname`, `address`, `telephone`, `username`, `password`) VALUES
(016, 'Meaw', 'Majaa', '12/3 ต.ไผ่ทอง จ.ระยอง', 2147483647, 'Dekdibbs555', '1234'),
(017, 'Meaw', 'Dibbs', '12/3 ต.ไผ่ทอง จ.ระยอง', 2147483647, 'Dekdibbs0', '1234'),
(018, 'Meaw', 'Najaa', '12/3 ต.ไผ่ทอง จ.ระยอง', 2147483647, 'SydneyEGO', '1234');

-- --------------------------------------------------------

--
-- Table structure for table `tb_order`
--

CREATE TABLE `tb_order` (
  `orderID` int(10) UNSIGNED ZEROFILL NOT NULL COMMENT 'เลขที่ใบสั่งซื้อ',
  `cus_id` int(6) UNSIGNED ZEROFILL NOT NULL COMMENT 'รหัสลูกค้า',
  `cus_name` varchar(75) NOT NULL COMMENT 'ชื่อลูกค้า',
  `address` text NOT NULL COMMENT 'ที่อยู่',
  `telephone` varchar(10) NOT NULL COMMENT 'เบอร์โทร',
  `total_price` float NOT NULL COMMENT 'ราคารวมสุทธิ',
  `order_status` varchar(1) NOT NULL COMMENT 'สถานะการสั่งซื้อ ',
  `reg_date` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT 'วันที่สั่งซื้อ',
  `receipt_file` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Dumping data for table `tb_order`
--

INSERT INTO `tb_order` (`orderID`, `cus_id`, `cus_name`, `address`, `telephone`, `total_price`, `order_status`, `reg_date`, `receipt_file`) VALUES
(0000000001, 000016, 'asdasda', 'dsa', 'dasd', 50600, '1', '2024-10-14 18:28:43', NULL),
(0000000002, 000016, 'asda', 'sad', 'sad', 92000, '1', '2024-10-14 18:29:06', NULL),
(0000000003, 000018, 'asdas', 'd', 'asasdd', 14000, '1', '2024-10-14 18:29:17', NULL),
(0000000004, 000018, 'asdasd', 'asd', 'asd', 13200, '1', '2024-10-15 18:29:31', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `type`
--

CREATE TABLE `type` (
  `type_id` int(3) UNSIGNED ZEROFILL NOT NULL COMMENT 'รหัสประเภทสินค้า',
  `type_name` varchar(50) NOT NULL COMMENT 'รหัสชื่อประเภทสินค้า'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `log_admin`
--
ALTER TABLE `log_admin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `order_detail`
--
ALTER TABLE `order_detail`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_order` (`orderID`);

--
-- Indexes for table `payment`
--
ALTER TABLE `payment`
  ADD PRIMARY KEY (`PaymentID`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`pro_id`);

--
-- Indexes for table `tb_admin`
--
ALTER TABLE `tb_admin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tb_customer`
--
ALTER TABLE `tb_customer`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tb_order`
--
ALTER TABLE `tb_order`
  ADD PRIMARY KEY (`orderID`);

--
-- Indexes for table `type`
--
ALTER TABLE `type`
  ADD PRIMARY KEY (`type_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `log_admin`
--
ALTER TABLE `log_admin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `order_detail`
--
ALTER TABLE `order_detail`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT COMMENT 'ลำดับที่', AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `payment`
--
ALTER TABLE `payment`
  MODIFY `PaymentID` int(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `pro_id` int(6) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT COMMENT 'รหัสสินค้า', AUTO_INCREMENT=12321427;

--
-- AUTO_INCREMENT for table `tb_admin`
--
ALTER TABLE `tb_admin`
  MODIFY `id` int(6) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT COMMENT 'รหัส ADMIN', AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `tb_customer`
--
ALTER TABLE `tb_customer`
  MODIFY `id` int(3) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT COMMENT 'รหัสสมาชิก', AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `tb_order`
--
ALTER TABLE `tb_order`
  MODIFY `orderID` int(10) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT COMMENT 'เลขที่ใบสั่งซื้อ', AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `type`
--
ALTER TABLE `type`
  MODIFY `type_id` int(3) UNSIGNED ZEROFILL NOT NULL AUTO_INCREMENT COMMENT 'รหัสประเภทสินค้า', AUTO_INCREMENT=5;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `order_detail`
--
ALTER TABLE `order_detail`
  ADD CONSTRAINT `fk_order` FOREIGN KEY (`orderID`) REFERENCES `tb_order` (`orderID`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
