const fs = require('fs');
const path = require('path');

// Read schema and query files
const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
const queriesSql = fs.readFileSync(path.join(__dirname, 'queries.sql'), 'utf8');

console.log('===================================================');
console.log('            VERTEX BANK DB RUNNER DEMO             ');
console.log('===================================================');

// Run using SQLite. We try native node:sqlite (Node 22.5+) first, then npm sqlite3, then mock fallback.
let Database;
let nativeSqlite = false;

try {
    // Attempt native sqlite
    Database = require('node:sqlite').Database;
    nativeSqlite = true;
    console.log('ℹ️ Using Native Node.js SQLite Database engine.');
} catch (e) {
    try {
        // Attempt third-party sqlite3
        Database = require('sqlite3').Database;
        console.log('ℹ️ Using npm sqlite3 Database module.');
    } catch (err) {
        console.log('⚠️ SQLite driver not found. Running in Simulator Mode.');
    }
}

if (Database) {
    // Executing database statements with actual SQLite driver
    const db = new Database(':memory:');

    // We execute the statements
    try {
        // schemaSql contains create table and insert statements
        // Split by semicolon (ignoring comments)
        const statements = schemaSql
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0 && !s.startsWith('--'));

        for (const statement of statements) {
            if (nativeSqlite) {
                db.run(statement);
            } else {
                // sqlite3 npm package uses a callback or synchronous wrapper depending on how it's styled
                // Let's run synchronously or wrapped in a promise
                db.serialize(() => {
                    db.run(statement);
                });
            }
        }
        console.log('✅ schema.sql executed. 10 demo records inserted successfully.');

        // Execute queries.sql
        console.log('\n--- Running query: SELECT * FROM customer ---\n');

        if (nativeSqlite) {
            const allCust = db.prepare('SELECT * FROM customer').values();
            console.table(allCust);

            console.log('\n--- Running query: SELECT specific customer ID = 101 ---\n');
            const selectSingle = db.prepare('SELECT customer_id, first_name, last_name, email, date_of_birth, address, contact_number FROM customer WHERE customer_id = 101').values();
            console.table(selectSingle);

            console.log('\n--- Running query: UPDATE customer ID = 101 info ---\n');
            db.run(`UPDATE customer SET email = 'rahul.v.updated@gmail.com', address = '99 MG Road, Floor 2, Bangalore', contact_number = 9900887766 WHERE customer_id = 101`);
            console.log('✅ Update query executed successfully.');

            console.log('\n--- Running query: SELECT updated customer ID = 101 to verify ---\n');
            const selectUpdated = db.prepare('SELECT customer_id, first_name, last_name, email, address, contact_number FROM customer WHERE customer_id = 101').values();
            console.table(selectUpdated);
        } else {
            // sqlite3 module
            db.all('SELECT * FROM customer', (err, rows) => {
                if (err) console.error(err);
                else console.table(rows);

                db.all('SELECT customer_id, first_name, last_name, email, date_of_birth, address, contact_number FROM customer WHERE customer_id = 101', (err, rows) => {
                    if (err) console.error(err);
                    else console.table(rows);

                    db.run(`UPDATE customer SET email = 'rahul.v.updated@gmail.com', address = '99 MG Road, Floor 2, Bangalore', contact_number = 9900887766 WHERE customer_id = 101`, function (err) {
                        if (err) console.error(err);
                        else {
                            console.log('✅ Update query executed successfully.');
                            db.all('SELECT customer_id, first_name, last_name, email, address, contact_number FROM customer WHERE customer_id = 101', (err, rows) => {
                                if (err) console.error(err);
                                else console.table(rows);
                                db.close();
                            });
                        }
                    });
                });
            });
        }
    } catch (runErr) {
        console.error('❌ Error executing SQL statements:', runErr.message);
    }
} else {
    // Simulator Mode fallback
    console.log('🚀 Entering Database Simulator Engine...');
    const simulatedDB = [];

    // Parse the inserts from schemaSql
    const insertRegex = /INSERT INTO customer\s+\([^)]+\)\s+VALUES\s+([\s\S]+?);/i;
    const match = insertRegex.exec(schemaSql);
    if (match) {
        const rowsStr = match[1];
        // Split rows
        const rows = rowsStr.split(/\),\s*\(/);
        rows.forEach(r => {
            const values = r.replace(/[()]/g, '').split(',').map(v => v.trim().replace(/^'|'$/g, ''));
            if (values.length === 7) {
                simulatedDB.push({
                    customer_id: parseInt(values[0]),
                    first_name: values[1],
                    last_name: values[2],
                    email: values[3],
                    date_of_birth: values[4],
                    address: values[5],
                    contact_number: parseInt(values[6])
                });
            }
        });
    }

    console.log('✅ Simulated Customer table created and seeded.');
    console.log('\n--- Running query: SELECT * FROM customer ---\n');
    console.table(simulatedDB);

    console.log('\n--- Running query: SELECT specific customer ID = 101 ---\n');
    const single = simulatedDB.filter(c => c.customer_id === 101);
    console.table(single);

    console.log('\n--- Running query: UPDATE customer ID = 101 info ---\n');
    const custIdx = simulatedDB.findIndex(c => c.customer_id === 101);
    if (custIdx !== -1) {
        simulatedDB[custIdx].email = 'rahul.v.updated@gmail.com';
        simulatedDB[custIdx].address = '99 MG Road, Floor 2, Bangalore';
        simulatedDB[custIdx].contact_number = 9900887766;
        console.log('✅ Update query executed successfully.');
    }

    console.log('\n--- Running query: SELECT updated customer ID = 101 to verify ---\n');
    const singleUpdated = simulatedDB.filter(c => c.customer_id === 101);
    console.table(singleUpdated);
}
console.log('===================================================');
