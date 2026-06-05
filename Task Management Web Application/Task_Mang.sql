CREATE DATABASE IF NOT EXISTS taskmanager;
USE taskmanager;
CREATE TABLE IF NOT EXISTS taskmanagerItems (
    ID INT PRIMARY KEY AUTO_INCREMENT,
    itemDescription VARCHAR(100),
    completed BOOLEAN DEFAULT FALSE
);
SELECT * FROM taskmanagerItems;