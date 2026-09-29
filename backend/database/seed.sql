-- Seed data. All demo accounts use the password: Password@123  (change immediately in any real environment)
USE healthcare_db;

INSERT INTO roles (id, name) VALUES
 (1,'patient'),(2,'doctor'),(3,'nurse'),(4,'pharmacist'),(5,'lab_staff'),(6,'admin');

INSERT INTO departments (id, name, description) VALUES
 (1,'General Medicine','Primary care and general consultation'),
 (2,'Cardiology','Heart and blood vessel care'),
 (3,'Pediatrics','Child healthcare'),
 (4,'Orthopedics','Bones and joints');

INSERT INTO users (id, role_id, name, email, password_hash) VALUES
 (1,6,'System Admin','admin@hms.local','$2b$10$HYxc.nZWvm3CWTcol5hdPOmaSJIDNZqA767u/1UthdMV9K.q6SoTS'),
 (2,2,'Nimal Perera','doctor@hms.local','$2b$10$HYxc.nZWvm3CWTcol5hdPOmaSJIDNZqA767u/1UthdMV9K.q6SoTS'),
 (3,3,'Kamala Silva','nurse@hms.local','$2b$10$HYxc.nZWvm3CWTcol5hdPOmaSJIDNZqA767u/1UthdMV9K.q6SoTS'),
 (4,4,'Sunil Fernando','pharmacist@hms.local','$2b$10$HYxc.nZWvm3CWTcol5hdPOmaSJIDNZqA767u/1UthdMV9K.q6SoTS'),
 (5,5,'Anoma Jayasinghe','lab@hms.local','$2b$10$HYxc.nZWvm3CWTcol5hdPOmaSJIDNZqA767u/1UthdMV9K.q6SoTS'),
 (6,1,'Saman Kumara','patient@hms.local','$2b$10$HYxc.nZWvm3CWTcol5hdPOmaSJIDNZqA767u/1UthdMV9K.q6SoTS'),
 (7,2,'Ruwan Wijesekara','doctor2@hms.local','$2b$10$HYxc.nZWvm3CWTcol5hdPOmaSJIDNZqA767u/1UthdMV9K.q6SoTS');

INSERT INTO doctors (id, user_id, department_id, specialization, license_no) VALUES
 (1,2,1,'General Physician','LIC-1001'),
 (2,7,2,'Cardiologist','LIC-1002');
INSERT INTO nurses (id, user_id, department_id, ward) VALUES (1,3,1,'Ward A');
INSERT INTO patients (id, user_id, dob, gender, phone, address, blood_group) VALUES
 (1,6,'1990-05-14','male','0771234567','12 Beach Road, Negombo','O+');

INSERT INTO medicines (name, unit_price, stock_qty, expiry_date) VALUES
 ('Paracetamol 500mg',2.50,500,'2028-06-30'),
 ('Amoxicillin 250mg',8.00,200,'2027-12-31'),
 ('Ibuprofen 400mg',4.25,300,'2028-03-31'),
 ('Cetirizine 10mg',3.00,8,'2027-09-30'),
 ('Omeprazole 20mg',6.50,150,'2028-01-31');

INSERT INTO lab_tests (name, price) VALUES
 ('Complete Blood Count',1500.00),('Fasting Blood Sugar',800.00),
 ('Lipid Profile',2500.00),('Urine Full Report',700.00);
