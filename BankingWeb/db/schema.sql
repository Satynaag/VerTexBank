-- US011: Create Customer Table
CREATE TABLE IF NOT EXISTS customer (
    customer_id INTEGER PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    address VARCHAR(100) NOT NULL,
    contact_number INTEGER NOT NULL -- Maximum 10 digits
);

-- Insert 10 Demo Records
INSERT INTO customer (customer_id, first_name, last_name, email, date_of_birth, address, contact_number) VALUES
(101, 'Rahul', 'Varma', 'rahul.varma@gmail.com', '1995-04-12', '12 Ring Road, Bangalore', 9876543210),
(102, 'Sita', 'Raman', 'sita.raman@yahoo.com', '1992-09-22', '45 Green Avenue, Chennai', 8765432109),
(103, 'Sheetal', 'Patil', 'sheetal.patil@outlook.com', '1988-12-05', '78 Hill View, Pune', 7654321098),
(104, 'Pooja', 'Patil', 'pooja.patil@gmail.com', '1996-07-15', '23 Park Street, Mumbai', 6543210987),
(105, 'Rahul', 'Sharma', 'rahul.sharma@gmail.com', '1990-01-30', '89 Sky Gardens, Delhi', 9988776655),
(106, 'Pooja', 'Srikari', 'pooja.srikari@gmail.com', '1994-11-20', '56 Lake View Road, Hyderabad', 8877665544),
(107, 'Pooja', 'Rewa', 'pooja.rewa@gmail.com', '1991-03-25', '14 Temple Street, Kolkata', 7766554433),
(108, 'Dan', 'Stewart', 'dan.stewart@gmail.com', '1985-05-18', '77 Broadway Crescent, Noida', 6655443322),
(109, 'Sia', 'R', 'sia.r@outlook.com', '2000-10-10', '90 Palm Grove, Bangalore', 9008007006),
(110, 'Sonali', 'G', 'sonali.g@gmail.com', '1997-08-08', '11 Sea Crest, Goa', 9112233445);
