#!/bin/bash
CSV_FILE="${1:-customers.csv}"
TARGET_ACC="190607"

# Check if file exists
if [ ! -f "$CSV_FILE" ]; then
    # If run from parent directory, check unix/customers.csv
    if [ -f "unix/customers.csv" ]; then
        CSV_FILE="unix/customers.csv"
    else
        echo "Error: CSV file not found."
        exit 1
    fi
fi

# Search using awk. 
# Matches AccountNo field (stripping whitespace).
# If found, displays details. If not, outputs the exact error message.
result=$(awk -F',' -v acc="$TARGET_ACC" '
    BEGIN { found = 0; }
    NR > 1 {
        val1 = $1; gsub(/^[ \t]+|[ \t]+$/, "", val1);
        val2 = $2; gsub(/^[ \t]+|[ \t]+$/, "", val2);
        val3 = $3; gsub(/^[ \t]+|[ \t]+$/, "", val3);
        val4 = $4; gsub(/^[ \t]+|[ \t]+$/, "", val4);
        val5 = $5; gsub(/^[ \t]+|[ \t]+$/, "", val5);
        if (val1 == acc) {
            print "--------------------------------------------"
            print "Customer Found:"
            print "--------------------------------------------"
            print "Account No:      " val1
            print "Customer Name:   " val2
            print "Creation Date:   " val3
            print "Account Type:    " val4
            print "Balance:         $" val5
            print "--------------------------------------------"
            found = 1;
            exit;
        }
    }
    END {
        if (found == 0) {
            print "Cusomer Details not available or Customer do not exist ";
        }
    }
' "$CSV_FILE")

echo "$result"
