const readline = require('readline');

// In-memory collection of customer accounts
const accountsCollection = [];

// Helper function to read input using standard readline with promises
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const askQuestion = (query) => {
    return new Promise((resolve) => rl.question(query, resolve));
};

// Check if string contains only digits
const isDigitsOnly = (str, len = null) => {
    if (len !== null && str.length !== len) return false;
    return /^\d+$/.test(str);
};

// Generate a random account number (e.g. 8-digit) for automatically assigning
const generateAccountNumber = () => {
    return Math.floor(10000000 + Math.random() * 90000000).toString();
};

async function createAccountFlow() {
    console.log('\n=========================================');
    console.log('         CREATE CUSTOMER ACCOUNT         ');
    console.log('=========================================');

    // 1. Customer No: 7 digit unique number
    let customerNo = '';
    while (true) {
        customerNo = await askQuestion('Enter Customer ID (7 Digits): ');
        customerNo = customerNo.trim();
        if (!isDigitsOnly(customerNo, 7)) {
            console.log('❌ Error: Customer ID must be exactly 7 digits.');
            continue;
        }
        // Unique check
        const duplicate = accountsCollection.find(acc => acc.customerNo === customerNo);
        if (duplicate) {
            console.log('❌ Error: This Customer ID is already registered.');
            continue;
        }
        break;
    }

    // 2. Customer Name: Maximum 50 characters
    let customerName = '';
    while (true) {
        customerName = await askQuestion('Enter Customer Name (Max 50 chars): ');
        customerName = customerName.trim();
        if (customerName.length === 0 || customerName.length > 50) {
            console.log('❌ Error: Name cannot be empty and must be <= 50 characters.');
            continue;
        }
        break;
    }

    // 3. Email
    let email = '';
    while (true) {
        email = await askQuestion('Enter Email Address: ');
        email = email.trim();
        if (!email.includes('@') || !email.includes('.')) {
            console.log('❌ Error: Please enter a valid email address.');
            continue;
        }
        break;
    }

    // 4. Address: Maximum 100 characters
    let address = '';
    while (true) {
        address = await askQuestion('Enter Address (Max 100 chars): ');
        address = address.trim();
        if (address.length === 0 || address.length > 100) {
            console.log('❌ Error: Address cannot be empty and must be <= 100 characters.');
            continue;
        }
        break;
    }

    // 5. Contact Number: Maximum 10 characters
    let contactNumber = '';
    while (true) {
        contactNumber = await askQuestion('Enter Contact Number (Max 10 digits): ');
        contactNumber = contactNumber.trim();
        if (!isDigitsOnly(contactNumber) || contactNumber.length > 10) {
            console.log('❌ Error: Contact number must be digits only and maximum 10 digits.');
            continue;
        }
        break;
    }

    // 6. Aadhaar Number: Maximum 12 characters
    let aadhaarNo = '';
    while (true) {
        aadhaarNo = await askQuestion('Enter Aadhaar Number (Max 12 digits): ');
        aadhaarNo = aadhaarNo.trim();
        if (!isDigitsOnly(aadhaarNo) || aadhaarNo.length > 12) {
            console.log('❌ Error: Aadhaar must be digits only and maximum 12 digits.');
            continue;
        }
        break;
    }

    // 7. Pan Number: Maximum 10 characters
    let panNo = '';
    while (true) {
        panNo = await askQuestion('Enter PAN Number (Max 10 chars): ');
        panNo = panNo.trim().toUpperCase();
        if (panNo.length === 0 || panNo.length > 10) {
            console.log('❌ Error: PAN card number cannot be empty and maximum 10 characters.');
            continue;
        }
        break;
    }

    // 8. Initial deposit amount: Numeric
    let initialDeposit = 0;
    while (true) {
        const depositInput = await askQuestion('Enter Initial Deposit Amount ($): ');
        initialDeposit = parseFloat(depositInput);
        if (isNaN(initialDeposit) || initialDeposit < 0) {
            console.log('❌ Error: Please enter a valid initial deposit amount (>= 0).');
            continue;
        }
        break;
    }

    // Automatically generate account number
    const accountNo = generateAccountNumber();

    // Insert to appropriate collection
    const newAccount = {
        customerNo,
        customerName,
        email,
        address,
        contactNumber,
        aadhaarNo,
        panNo,
        accountNo,
        balance: initialDeposit
    };

    accountsCollection.push(newAccount);

    console.log('\n=========================================');
    console.log('🎉 Account is created successfully');
    console.log(`Generated Account Number: ${accountNo}`);
    console.log('=========================================\n');
}

async function depositMoneyFlow() {
    console.log('\n=========================================');
    console.log('              DEPOSIT FUNDS              ');
    console.log('=========================================');

    const accountNo = await askQuestion('Enter Account Number or Customer ID to Deposit: ');
    const account = accountsCollection.find(acc =>
        acc.accountNo === accountNo.trim() || acc.customerNo === accountNo.trim()
    );

    if (!account) {
        console.log('❌ Error: Account not found.');
        return;
    }

    const depositInput = await askQuestion(`Account holder: ${account.customerName}\nCurrent Balance: $${account.balance.toFixed(2)}\nEnter Deposit Amount ($): `);
    const amount = parseFloat(depositInput);

    if (isNaN(amount) || amount <= 0) {
        console.log('❌ Error: Invalid deposit amount.');
        return;
    }

    // Update balance
    account.balance += amount;

    console.log('\n=========================================');
    console.log('✅ Amount deposited successfully.');
    console.log(`Updated Ledger Balance: $${account.balance.toFixed(2)}`);
    console.log('=========================================\n');
}

async function withdrawMoneyFlow() {
    console.log('\n=========================================');
    console.log('             WITHDRAW FUNDS              ');
    console.log('=========================================');

    const accountNo = await askQuestion('Enter Account Number or Customer ID to Withdraw: ');
    const account = accountsCollection.find(acc =>
        acc.accountNo === accountNo.trim() || acc.customerNo === accountNo.trim()
    );

    if (!account) {
        console.log('❌ Error: Account not found.');
        return;
    }

    const withdrawInput = await askQuestion(`Account holder: ${account.customerName}\nCurrent Balance: $${account.balance.toFixed(2)}\nEnter Withdrawal Amount ($): `);
    const amount = parseFloat(withdrawInput);

    if (isNaN(amount) || amount <= 0) {
        console.log('❌ Error: Invalid withdrawal amount.');
        return;
    }

    if (account.balance < amount) {
        console.log('❌ Error: Insufficient ledger balance.');
        return;
    }

    const remainingBalance = account.balance - amount;

    // US009.2 Rule: "Minimum balance should be 500" if remaining amount balance is less than 250
    if (remainingBalance < 250) {
        console.log('⚠️ ”Minimum balance should be 500”');
        console.log('❌ Error: Operation cancelled because remaining balance goes below threshold.');
        return;
    }

    // Update balance
    account.balance = remainingBalance;

    console.log('\n=========================================');
    console.log('✅ Cash withdrawal successful.');
    console.log(`Updated Ledger Balance: $${account.balance.toFixed(2)}`);
    console.log('=========================================\n');
}

async function balanceCheckingFlow() {
    console.log('\n=========================================');
    console.log('             BALANCE CHECKING            ');
    console.log('=========================================');

    const accountNo = await askQuestion('Enter Account Number or Customer ID to Check: ');
    const account = accountsCollection.find(acc =>
        acc.accountNo === accountNo.trim() || acc.customerNo === accountNo.trim()
    );

    if (!account) {
        console.log('❌ Error: Account not found.');
        return;
    }

    console.log('\nAccount Details:');
    console.log('-----------------------------------------');
    console.log(`Customer No:    ${account.customerNo}`);
    console.log(`Customer Name:  ${account.customerName}`);
    console.log(`Email Address:  ${account.email}`);
    console.log(`Mailing Address:${account.address}`);
    console.log(`Phone Primary:  ${account.contactNumber}`);
    console.log(`Aadhaar No:     ${account.aadhaarNo}`);
    console.log(`PAN Number:     ${account.panNo}`);
    console.log(`Account No:     ${account.accountNo}`);
    console.log('-----------------------------------------');
    console.log(`LEDGER BALANCE: $${account.balance.toFixed(2)}`);
    console.log('=========================================\n');
}

async function mainLoop() {
    // Inject some initial seed accounts into the collection to make debugging & testing easier
    accountsCollection.push({
        customerNo: '1000001',
        customerName: 'Alice Smith',
        email: 'alice@vertex.com',
        address: '102 Neon St, Seattle',
        contactNumber: '9876543210',
        aadhaarNo: '123456789012',
        panNo: 'ABCDE1234F',
        accountNo: '88888888',
        balance: 1500
    });

    accountsCollection.push({
        customerNo: '1000002',
        customerName: 'Bob Jenkins',
        email: 'bob@vertex.com',
        address: '504 Electron Rd, Chicago',
        contactNumber: '8765432109',
        aadhaarNo: '234567890123',
        panNo: 'BCDEF2345G',
        accountNo: '99999999',
        balance: 200
    });

    let running = true;
    while (running) {
        console.log('=========================================');
        console.log('     VERTEX BANK - ADMIN PORTAL MENU     ');
        console.log('=========================================');
        console.log('a. Create Account');
        console.log('b. Deposit Amount');
        console.log('c. Withdraw Money');
        console.log('d. Balance Checking');
        console.log('e. Exit Terminal System');
        console.log('=========================================');

        const option = await askQuestion('Select Operation Choice (a-e): ');
        const choice = option.trim().toLowerCase();

        switch (choice) {
            case 'a':
                await createAccountFlow();
                break;
            case 'b':
                await depositMoneyFlow();
                break;
            case 'c':
                await withdrawMoneyFlow();
                break;
            case 'd':
                await balanceCheckingFlow();
                break;
            case 'e':
                console.log('Shutting down Admin CLI system... Goodbye!');
                running = false;
                break;
            default:
                console.log('❌ Invalid selection. Please choose an option from a to e.');
                break;
        }
    }
    rl.close();
}

mainLoop();
