const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, 'customers.csv');

if (!fs.existsSync(csvPath)) {
    console.error('Error: customers.csv not found.');
    process.exit(1);
}

const csvData = fs.readFileSync(csvPath, 'utf8');

console.log('===================================================');
console.log('            UNIX OPERATIONS SIMULATOR              ');
console.log('===================================================');

// Parse CSV manually
const lines = csvData.split('\n').map(l => l.trim()).filter(l => l.length > 0);
const headers = lines[0].split(',');
const rows = lines.slice(1).map(l => {
    const parts = l.split(',');
    return {
        AccountNo: parts[0]?.trim(),
        CustomerName: parts[1]?.trim(),
        DateofAccountCreation: parts[2]?.trim(),
        AccountType: parts[3]?.trim(),
        Balance: parseFloat(parts[4]?.trim() || '0')
    };
});

// US014: Search for a customer having account no = 190607
console.log('\n--- [US014] Searching for Account: 190607 ---');
const targetAccount = '190607';
const foundAccount = rows.find(r => r.AccountNo === targetAccount);

if (foundAccount) {
    console.log('--------------------------------------------');
    console.log('Customer Found:');
    console.log('--------------------------------------------');
    console.log(`Account No:      ${foundAccount.AccountNo}`);
    console.log(`Customer Name:   ${foundAccount.CustomerName}`);
    console.log(`Creation Date:   ${foundAccount.DateofAccountCreation}`);
    console.log(`Account Type:    ${foundAccount.AccountType}`);
    console.log(`Balance:         $${foundAccount.Balance}`);
    console.log('--------------------------------------------');
} else {
    console.log('Cusomer Details not available or Customer do not exist ');
}

// US015: Search customers with balance >= 30000
console.log('\n--- [US015] Customers with Balance >= $30000 ---');
console.log('==========================================================');
console.log('Account No   | Name             | Created Date | Type         | Balance ');
console.log('----------------------------------------------------------');
let count = 0;
rows.forEach(r => {
    if (r.Balance >= 30000) {
        const acc = r.AccountNo.padEnd(12);
        const name = r.CustomerName.padEnd(16);
        const date = r.DateofAccountCreation.padEnd(12);
        const type = r.AccountType.padEnd(12);
        const bal = `$${r.Balance.toFixed(0)}`.padEnd(8);
        console.log(`${acc} | ${name} | ${date} | ${type} | ${bal}`);
        count++;
    }
});
console.log('==========================================================');
console.log(`Total customers found: ${count}`);
console.log('===================================================');
