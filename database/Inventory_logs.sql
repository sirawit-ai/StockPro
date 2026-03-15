-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: db:3306
-- Generation Time: Mar 15, 2026 at 10:09 PM
-- Server version: 8.0.45
-- PHP Version: 8.3.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `StockPro`
--

-- --------------------------------------------------------

--
-- Table structure for table `Inventory_logs`
--

CREATE TABLE `Inventory_logs` (
  `Id` int NOT NULL,
  `Product_id` int NOT NULL,
  `Action_type` enum('IN','OUT') NOT NULL,
  `Amount` int NOT NULL,
  `Created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `Inventory_logs`
--

INSERT INTO `Inventory_logs` (`Id`, `Product_id`, `Action_type`, `Amount`, `Created_at`) VALUES
(1, 1, 'IN', 5, '2026-03-15 20:01:29'),
(2, 2, 'OUT', 3, '2026-03-15 20:01:29');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `Inventory_logs`
--
ALTER TABLE `Inventory_logs`
  ADD PRIMARY KEY (`Id`),
  ADD KEY `Product_id` (`Product_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `Inventory_logs`
--
ALTER TABLE `Inventory_logs`
  MODIFY `Id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `Inventory_logs`
--
ALTER TABLE `Inventory_logs`
  ADD CONSTRAINT `FK_logs_product` FOREIGN KEY (`Product_id`) REFERENCES `Products` (`Products_id`) ON DELETE RESTRICT ON UPDATE RESTRICT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
