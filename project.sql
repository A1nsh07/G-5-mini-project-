DROP DATABASE IF EXISTS project;
CREATE DATABASE project;
USE project;

-- 2. Create Admin Table
CREATE TABLE `admin` (
  `Name` varchar(40) DEFAULT NULL,
  `Email` varchar(60) NOT NULL,
  `Password` varchar(40) DEFAULT NULL,
  PRIMARY KEY (`Email`)
);

-- Insert Admin Data
INSERT INTO `admin` (`Name`, `Email`, `Password`) VALUES
('Abhishek', 'abhi@gmail.com', 'abhi@123');


-- 3. Create Users Table
CREATE TABLE `users` (
  `name` varchar(30) DEFAULT NULL,
  `email` varchar(30) NOT NULL,
  `password` varchar(40) DEFAULT NULL,
  PRIMARY KEY (`email`)
);

-- Insert Dummy Users
INSERT INTO `users` (`name`, `email`, `password`) VALUES
('Amit', 'amit@yahoo.com', 'amit111'),
('Ansh', 'ansh@gmail.com', 'root1234');


-- 4. Create Products Table
CREATE TABLE `addproducts` (
  `productCategory` varchar(50) DEFAULT NULL,
  `productId` varchar(30) NOT NULL,
  `productName` varchar(50) DEFAULT NULL,
  `productQuantity` int(11) DEFAULT NULL,
  `productPrice` int(11) DEFAULT NULL,
  `productDescription` varchar(200) DEFAULT NULL,
  `pimage` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`productId`)
);

-- Insert Dummy Products
INSERT INTO `addproducts` VALUES
('Boys Tshirt', 'BUYTSH001', 'Polo Tshirt', 15, 999, 'Boys H&M 3-pack T-shirts', 'single-image2.jpg'),
('Ladies Purse', 'LADPUR0001', 'Grey Purse', 6, 2999, 'Stylish designer handbag', 'selling-products19.jpg'),
('Men Trouser', 'MENTROU0001', 'Trouser', 20, 1299, 'Comfortable Linen Pants', 'insta-image4.jpg'),
('Men Trouser', 'MENTROU0002', 'Buffalo', 52, 1999, 'Men Regular Mid Rise Grey Jeans', 'selling-products5.jpg'),
('Men Tshirt', 'MENTSH0002', 'Lee Cooper', 54, 599, 'Cotton Blend Maroon T-Shirt', 'selling-products8.jpg');


-- 5. Create Cart Table
CREATE TABLE `addtocart` (
  `sno` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(40) DEFAULT NULL,
  `useremail` varchar(40) DEFAULT NULL,
  `productid` varchar(40) DEFAULT NULL,
  `productname` varchar(40) DEFAULT NULL,
  `productprice` int(11) DEFAULT NULL,
  `category` varchar(60) DEFAULT NULL,
  `pimage` varchar(60) DEFAULT NULL,
  PRIMARY KEY (`sno`)
);


-- 6. Create Contact Messages Table
CREATE TABLE `contact` (
  `name` varchar(40) DEFAULT NULL,
  `email` varchar(40) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `message` varchar(150) DEFAULT NULL
);


-- 7. Create Orders Table
CREATE TABLE `orders` (
  `oid` int(11) NOT NULL AUTO_INCREMENT,
  `uname` varchar(40) DEFAULT NULL,
  `uemail` varchar(50) DEFAULT NULL,
  `productname` varchar(300) DEFAULT NULL,
  `address` varchar(150) DEFAULT NULL,
  `city` varchar(40) DEFAULT NULL,
  `zip` varchar(20) DEFAULT NULL,
  `phonenumber` varchar(20) DEFAULT NULL,
  `amount` float DEFAULT NULL,
  `odate` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`oid`)
);
