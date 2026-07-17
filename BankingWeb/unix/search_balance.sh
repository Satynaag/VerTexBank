#!/bin/bash
CSV_FILE="${1:-customers.csv}"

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

# Header
echo "=========================================================="
echo "Customers with Balance >= \$30000"
echo "=========================================================="
printf "%-12s | %-16s | %-12s | %-12s | %-8s\n" "Account No" "Name" "Created Date" "Type" "Balance"
echo "----------------------------------------------------------"

# Search and print using awk
awk -F',' '
    NR > 1 {
        val1 = $1; gsub(/^[ \t]+|[ \t]+$/, "", val1);
        val2 = $2; gsub(/^[ \t]+|[ \t]+$/, "", val2);
        val3 = $3; gsub(/^[ \t]+|[ \t]+$/, "", val3);
        val4 = $4; gsub(/^[ \t]+|[ \t]+$/, "", val4);
        val5 = $5; gsub(/^[ \t]+|[ \t]+$/, "", val5);
        
        # Numeric coercion
        bal = val5 + 0;
        if (bal >= 30000) {
            printf "%-12s | %-16s | %-12s | %-12s | \$%-8s\n", val1, val2, val3, val4, val5;
        }
    }
' "$CSV_FILE"
echo "=========================================================="
