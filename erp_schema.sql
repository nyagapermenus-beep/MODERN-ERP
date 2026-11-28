-- NexusCore Enterprise ERP MySQL Schema
CREATE DATABASE IF NOT EXISTS nexuscore_erp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nexuscore_erp;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','accountant','warehouse','hr','sales') DEFAULT 'sales',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE invoices (
  id INT AUTO_INCREMENT PRIMARY KEY,
  invoice_no VARCHAR(30) UNIQUE NOT NULL,
  client_name VARCHAR(150) NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  payment_channel VARCHAR(60) NOT NULL,
  mpesa_receipt VARCHAR(40) NULL,
  status ENUM('pending','paid','overdue') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE inventory_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sku VARCHAR(40) UNIQUE NOT NULL,
  item_name VARCHAR(150) NOT NULL,
  category VARCHAR(80) NOT NULL,
  quantity INT DEFAULT 0,
  reorder_level INT DEFAULT 15,
  unit_cost DECIMAL(12,2) NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  staff_code VARCHAR(30) UNIQUE NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  department VARCHAR(80) NOT NULL,
  gross_salary DECIMAL(12,2) NOT NULL,
  paye_tax DECIMAL(12,2) DEFAULT 0,
  nssf_deduction DECIMAL(12,2) DEFAULT 0,
  shif_deduction DECIMAL(12,2) DEFAULT 0,
  net_salary DECIMAL(12,2) NOT NULL
);
