-- ============================================================
-- Compliance Project: Basic Contact Directory
-- Option 3 | compliance_db
-- ============================================================

CREATE DATABASE IF NOT EXISTS compliance_db;
USE compliance_db;

CREATE TABLE IF NOT EXISTS contacts (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    phone       VARCHAR(20)  NOT NULL UNIQUE,
    email       VARCHAR(150) NOT NULL UNIQUE,
    address     VARCHAR(255),
    category    VARCHAR(50)  NOT NULL DEFAULT 'General',
    created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Sample records (at least 3)
INSERT INTO contacts (name, phone, email, address, category) VALUES
('Maria Santos',    '09171234567', 'maria.santos@email.com',   'Rizal St., Sorsogon City',     'Family'),
('Juan Dela Cruz',  '09281234567', 'juan.delacruz@email.com',  'Mayon Ave., Legazpi City',     'Friend'),
('Ana Reyes',       '09391234567', 'ana.reyes@email.com',      'Quezon Blvd., Naga City',      'Work'),
('Pedro Bautista',  '09501234567', 'pedro.bautista@email.com', 'Luna St., Daet, Camarines Norte', 'Friend'),
('Rosa Garcia',     '09621234567', 'rosa.garcia@email.com',    'Bonifacio St., Iriga City',    'Work');
