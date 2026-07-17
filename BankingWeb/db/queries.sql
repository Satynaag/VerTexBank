-- US012: Select query to view all customer details
SELECT * FROM customer;

-- US012: Select query to view specific customer personal information by ID
SELECT customer_id, first_name, last_name, email, date_of_birth, address, contact_number 
FROM customer 
WHERE customer_id = 101;

-- US013: Update query to modify customer personal information
-- Let's update details of Rahul Varma (ID: 101)
UPDATE customer 
SET email = 'rahul.v.updated@gmail.com', 
    address = '99 MG Road, Floor 2, Bangalore',
    contact_number = 9900887766
WHERE customer_id = 101;

-- Select to verify update
SELECT customer_id, first_name, last_name, email, address, contact_number 
FROM customer 
WHERE customer_id = 101;
