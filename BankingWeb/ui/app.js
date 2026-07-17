// Initialize State
let accounts = JSON.parse(localStorage.getItem('vtx_accounts')) || [];
let currentUser = JSON.parse(localStorage.getItem('vtx_currentUser')) || null;

// DOM loaded event listener
document.addEventListener('DOMContentLoaded', () => {
    // Set current time in dashboard banner
    const timeElement = document.getElementById('current-time-str');
    if (timeElement) {
        timeElement.textContent = new Date().toISOString().split('T')[0];
    }

    // Check if user is already logged in
    if (currentUser) {
        setupDashboard();
        switchView('dashboard-view');
        showToast('Welcome back, session restored.', 'success');
    } else {
        switchView('register-view');
    }
});

// Helper: Show custom notification popup/message box
function showToast(message, type = 'info') {
    const container = document.getElementById('alert-container');
    if (!container) return;

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert-message ${type}`;

    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'error') iconClass = 'fa-triangle-exclamation';

    alertDiv.innerHTML = `
        <i class="fa-solid ${iconClass}"></i>
        <span>${message}</span>
    `;

    container.appendChild(alertDiv);

    // Auto-remove after 4 seconds
    setTimeout(() => {
        alertDiv.style.animation = 'slideIn 0.3s reverse forwards';
        setTimeout(() => alertDiv.remove(), 300);
    }, 4000);
}

// Redirects & view switches
function switchView(viewId) {
    // Hide all view panels
    document.getElementById('register-view').classList.add('hidden');
    document.getElementById('register-ack-view').classList.add('hidden');
    document.getElementById('login-view').classList.add('hidden');
    document.getElementById('dashboard-view').classList.add('hidden');

    // Show targeted panel
    document.getElementById(viewId).classList.remove('hidden');

    // Set active link button header tab
    const regBtn = document.getElementById('nav-btn-register');
    const logBtn = document.getElementById('nav-btn-login');
    const navProfile = document.getElementById('nav-user-profile');

    if (viewId === 'register-view' || viewId === 'register-ack-view') {
        regBtn.classList.remove('hidden');
        logBtn.classList.remove('hidden');
        regBtn.classList.add('active');
        logBtn.classList.remove('active');
        navProfile.classList.add('hidden');
    } else if (viewId === 'login-view') {
        regBtn.classList.remove('hidden');
        logBtn.classList.remove('hidden');
        regBtn.classList.remove('active');
        logBtn.classList.add('active');
        navProfile.classList.add('hidden');
    } else if (viewId === 'dashboard-view') {
        regBtn.classList.add('hidden');
        logBtn.classList.add('hidden');
        navProfile.classList.remove('hidden');
        if (currentUser) {
            document.getElementById('nav-user-name').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        }
    }
}

// Sub-tabs on Dashboard
function switchDashboardTab(tabId, el) {
    // Hide tabs
    const tabs = document.querySelectorAll('.dashboard-tab');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Active tabs list
    document.getElementById(tabId).classList.add('active');

    // Active sidebar highlight
    const items = document.querySelectorAll('.sidebar-item');
    items.forEach(item => item.classList.remove('active'));
    el.classList.add('active');

    // Specifically reload/repopulate data per tab
    if (tabId === 'overview-tab') {
        setupDashboard();
    } else if (tabId === 'deposit-tab') {
        document.getElementById('deposit-account').value = currentUser.accountNo;
        document.getElementById('deposit-amount').value = '';
    } else if (tabId === 'withdraw-tab') {
        document.getElementById('withdraw-account').value = currentUser.accountNo;
        document.getElementById('withdraw-amount').value = '';
        document.getElementById('withdraw-balance-warn').classList.add('hidden');
    } else if (tabId === 'profile-tab') {
        setupProfileForm();
    }
}

// US001: Register Customer
function handleRegister(e) {
    e.preventDefault();

    const custId = document.getElementById('reg-cust-id').value.trim();
    const firstName = document.getElementById('reg-first-name').value.trim();
    const lastName = document.getElementById('reg-last-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;
    const confirmPassword = document.getElementById('reg-confirm-password').value;
    const contact = document.getElementById('reg-contact').value.trim();
    const address = document.getElementById('reg-address').value.trim();

    // Password match validation
    if (password !== confirmPassword) {
        showToast('Password and Confirm Password should be same', 'error');
        return;
    }

    // Check unique customer validation (in memory check)
    const existingCust = accounts.find(acc => acc.custId.toLowerCase() === custId.toLowerCase());
    if (existingCust) {
        showToast('A customer with this ID already exists.', 'error');
        return;
    }

    // Generate Random 6 digit Account Number
    const accountNo = Math.floor(100000 + Math.random() * 900000).toString();

    // Assemble Customer record (Initial balance begins at a standard $2000 buffer)
    const newCustomer = {
        custId,
        firstName,
        lastName,
        email,
        password,
        contact,
        address,
        accountNo,
        balance: 2000 // Initial default balance
    };

    // Push and commit
    accounts.push(newCustomer);
    localStorage.setItem('vtx_accounts', JSON.stringify(accounts));

    // Transition to Acknowledgment Screen
    document.getElementById('ack-account-id').textContent = accountNo;
    document.getElementById('ack-customer-name').textContent = `${firstName} ${lastName}`;

    switchView('register-ack-view');
}

function redirectToLoginAfterAck() {
    switchView('login-view');
}

// US002: Login Customer
function handleLogin(e) {
    e.preventDefault();

    const accountNoInput = document.getElementById('login-account-number').value.trim();
    const passwordInput = document.getElementById('login-password').value;

    const foundAcc = accounts.find(acc => acc.accountNo === accountNoInput);

    if (!foundAcc || foundAcc.password !== passwordInput) {
        showToast('Invalid Account Number or Password.', 'error');
        return;
    }

    // Access authorized successfully
    currentUser = foundAcc;
    localStorage.setItem('vtx_currentUser', JSON.stringify(currentUser));

    // Popup MessageBox/Alert "Customer login successful." in green.
    showToast('Customer login successful.', 'success');

    // Redirect to Home Page Dashboard
    setTimeout(() => {
        setupDashboard();
        switchView('dashboard-view');
    }, 1000);
}

// Setup values for dashboard tab
function setupDashboard() {
    if (!currentUser) return;

    // Update labels
    document.getElementById('dash-cust-name-str').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById('dash-balance').textContent = currentUser.balance.toFixed(2);
    document.getElementById('dash-cust-id').textContent = currentUser.custId;
    document.getElementById('dash-acc-num').textContent = currentUser.accountNo;
    document.getElementById('dash-detail-email').textContent = currentUser.email;
    document.getElementById('dash-detail-phone').textContent = currentUser.contact;
    document.getElementById('dash-detail-address').textContent = currentUser.address;
}

// US003: Update customer details
function setupProfileForm() {
    if (!currentUser) return;

    document.getElementById('profile-cust-id').value = currentUser.custId;
    document.getElementById('profile-acc-num').value = currentUser.accountNo;
    document.getElementById('profile-first-name').value = currentUser.firstName;
    document.getElementById('profile-last-name').value = currentUser.lastName;
    document.getElementById('profile-email').value = currentUser.email;
    document.getElementById('profile-contact').value = currentUser.contact;
    document.getElementById('profile-address').value = currentUser.address;
}

function handleUpdateProfile(e) {
    e.preventDefault();

    const firstName = document.getElementById('profile-first-name').value.trim();
    const lastName = document.getElementById('profile-last-name').value.trim();
    const email = document.getElementById('profile-email').value.trim();
    const contact = document.getElementById('profile-contact').value.trim();
    const address = document.getElementById('profile-address').value.trim();

    // Find client record idx
    const accountIndex = accounts.findIndex(acc => acc.accountNo === currentUser.accountNo);
    if (accountIndex !== -1) {
        // Update user state fields
        accounts[accountIndex].firstName = firstName;
        accounts[accountIndex].lastName = lastName;
        accounts[accountIndex].email = email;
        accounts[accountIndex].contact = contact;
        accounts[accountIndex].address = address;

        currentUser = accounts[accountIndex];

        // Sync storage
        localStorage.setItem('vtx_accounts', JSON.stringify(accounts));
        localStorage.setItem('vtx_currentUser', JSON.stringify(currentUser));

        // Popup message box display: "Cutomer Update Successfull."
        showToast('Cutomer Update Successfull.', 'success');

        // Update sidebar and other components
        document.getElementById('nav-user-name').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    } else {
        showToast('Error syncing user profile changes.', 'error');
    }
}

// US004: Withdraw Cash
function handleWithdraw(e) {
    e.preventDefault();

    const amt = parseFloat(document.getElementById('withdraw-amount').value);
    const balanceWarning = document.getElementById('withdraw-balance-warn');

    if (isNaN(amt)) {
        showToast('Please enter a valid amount.', 'error');
        return;
    }

    // Rule: Minimum withdrawal is 1000
    if (amt < 1000) {
        showToast('Minimum amount that can be withdrawn is 1000', 'error');
        return;
    }

    // Check if user has sufficient funds
    if (currentUser.balance < amt) {
        showToast('Insufficient funds in account.', 'error');
        return;
    }

    const remaining = currentUser.balance - amt;

    // Rule: Warning on screen if remaining balance < 500
    if (remaining < 500) {
        balanceWarning.classList.remove('hidden');
        showToast('Transaction blocked. Remaining balance cannot be less than 500.', 'error');
        return;
    }

    // Process debit transaction
    const accountIndex = accounts.findIndex(acc => acc.accountNo === currentUser.accountNo);
    if (accountIndex !== -1) {
        accounts[accountIndex].balance = remaining;
        currentUser = accounts[accountIndex];

        localStorage.setItem('vtx_accounts', JSON.stringify(accounts));
        localStorage.setItem('vtx_currentUser', JSON.stringify(currentUser));

        showToast(`Withdrawal of $${amt.toFixed(2)} successful. New balance check succeeded.`, 'success');

        // Refresh balance text inputs
        document.getElementById('withdraw-amount').value = '';
        balanceWarning.classList.add('hidden');
    }
}

// US005: Deposit Cash
function handleDeposit(e) {
    e.preventDefault();

    const amt = parseFloat(document.getElementById('deposit-amount').value);

    if (isNaN(amt) || amt <= 0) {
        showToast('Please enter a valid amount.', 'error');
        return;
    }

    // Find customer and update credit balance
    const accountIndex = accounts.findIndex(acc => acc.accountNo === currentUser.accountNo);
    if (accountIndex !== -1) {
        accounts[accountIndex].balance += amt;
        currentUser = accounts[accountIndex];

        localStorage.setItem('vtx_accounts', JSON.stringify(accounts));
        localStorage.setItem('vtx_currentUser', JSON.stringify(currentUser));

        showToast(`Deposit of $${amt.toFixed(2)} credited successfully.`, 'success');
        document.getElementById('deposit-amount').value = '';
    } else {
        showToast('Error depositing balance.', 'error');
    }
}

// Logout session
function logout() {
    currentUser = null;
    localStorage.removeItem('vtx_currentUser');
    showToast('Logged out successfully.', 'info');
    setTimeout(() => {
        document.getElementById('reg-cust-id').value = '';
        document.getElementById('register-form').reset();
        document.getElementById('login-form').reset();
        switchView('login-view');
    }, 500);
}
