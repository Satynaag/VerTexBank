-- ====================================================================
-- US016: Employee Table Schema, Seed Data, and Clerk Bonus PL/SQL Block
-- ====================================================================

-- 1. Create Employee Table
CREATE TABLE Employee (
    Employee_ID NUMBER PRIMARY KEY,
    First_Name VARCHAR2(50) NOT NULL,
    Last_Name VARCHAR2(50) NOT NULL,
    Email VARCHAR2(100) NOT NULL,
    Contact_Number NUMBER(10) NOT NULL,
    Designation VARCHAR2(50) NOT NULL CONSTRAINT check_designation CHECK (Designation IN ('Clerk', 'Manager', 'Accountant')),
    Salary NUMBER(10) NOT NULL
);

-- 2. Insert 10 Demo Records
INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1001, 'Amit', 'Sharma', 'amit.sharma@vertex.com', 9582738491, 'Clerk', 25000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1002, 'Priya', 'Verma', 'priya.verma@vertex.com', 8927481023, 'Manager', 75000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1003, 'Rohan', 'Patel', 'rohan.patel@vertex.com', 9172638495, 'Accountant', 48000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1004, 'Kiran', 'Nair', 'kiran.nair@vertex.com', 7583920194, 'Clerk', 30000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1005, 'Sanjay', 'Gupta', 'sanjay.gupta@vertex.com', 8492019284, 'Clerk', 22000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1006, 'Neha', 'Reddy', 'neha.reddy@vertex.com', 9988776655, 'Manager', 90000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1007, 'Anjali', 'Rao', 'anjali.rao@vertex.com', 8877665544, 'Accountant', 52000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1008, 'Vikram', 'Singh', 'vikram.singh@vertex.com', 7766554433, 'Clerk', 28000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1009, 'David', 'Miller', 'david.miller@vertex.com', 6655443322, 'Manager', 55000);

INSERT INTO Employee (Employee_ID, First_Name, Last_Name, Email, Contact_Number, Designation, Salary) VALUES 
(1010, 'Sneha', 'Joshi', 'sneha.joshi@vertex.com', 9112233445, 'Accountant', 40000);


-- 3. PL/SQL PL/SQL Block: Apply 10% bonus for Clerks and Output Results
SET SERVEROUTPUT ON;
DECLARE
    -- Cursor to iterate over all clerks
    CURSOR c_clerks IS
        SELECT Employee_ID, First_Name, Last_Name, Designation, Salary
        FROM Employee
        WHERE Designation = 'Clerk';
    
    v_bonus NUMBER(10, 2);
    v_new_salary NUMBER(10, 2);
BEGIN
    DBMS_OUTPUT.PUT_LINE('========================================================================');
    DBMS_OUTPUT.PUT_LINE('             APPLYING 10% BONUS TO CLERK EMPLOYEES                      ');
    DBMS_OUTPUT.PUT_LINE('========================================================================');
    
    FOR r_emp IN c_clerks LOOP
        v_bonus := r_emp.Salary * 0.10;
        v_new_salary := r_emp.Salary + v_bonus;
        
        -- Update the database
        UPDATE Employee
        SET Salary = v_new_salary
        WHERE Employee_ID = r_emp.Employee_ID;
        
        -- Display output details
        DBMS_OUTPUT.PUT_LINE('Updated Clerk: ' || r_emp.First_Name || ' ' || r_emp.Last_Name || 
                             ' | Designation: ' || r_emp.Designation || 
                             ' | Old Salary: ' || r_emp.Salary || 
                             ' | New Salary: ' || v_new_salary);
    END LOOP;
    
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('========================================================================');
END;
/
