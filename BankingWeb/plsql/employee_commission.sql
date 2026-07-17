-- ====================================================================
-- US017: PL/SQL Block to apply 2% commission to high salary employees
-- ====================================================================

SET SERVEROUTPUT ON;
DECLARE
    -- Cursor select employees with salary >= 50000
    CURSOR c_high_salary IS
        SELECT Employee_ID, First_Name, Last_Name, Designation, Salary
        FROM Employee
        WHERE Salary >= 50000;
    
    v_commission NUMBER(10, 2);
    v_new_salary NUMBER(10, 2);
BEGIN
    DBMS_OUTPUT.PUT_LINE('========================================================================');
    DBMS_OUTPUT.PUT_LINE('       APPLYING 2% COMMISSION TO EMPLOYEES WITH SALARY >= 50000         ');
    DBMS_OUTPUT.PUT_LINE('========================================================================');
    
    FOR r_emp IN c_high_salary LOOP
        v_commission := r_emp.Salary * 0.02;
        v_new_salary := r_emp.Salary + v_commission;
        
        -- Update database record execution
        UPDATE Employee
        SET Salary = v_new_salary
        WHERE Employee_ID = r_emp.Employee_ID;
        
        -- Print results
        DBMS_OUTPUT.PUT_LINE('Updated High Earner: ' || r_emp.First_Name || ' ' || r_emp.Last_Name || 
                             ' | Designation: ' || r_emp.Designation || 
                             ' | Old Salary: ' || r_emp.Salary || 
                             ' | New Salary: ' || v_new_salary);
    END LOOP;
    
    COMMIT;
    DBMS_OUTPUT.PUT_LINE('========================================================================');
END;
/
