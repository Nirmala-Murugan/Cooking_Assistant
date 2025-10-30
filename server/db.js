const sqlite3 = require('sqlite3');
const fs = require('fs');
const path = require('path');
require('dotenv').config();


const DB_FILE = process.env.DATABASE || path.join(__dirname, 'nimmi.db');
const MIGRATIONS = fs.readFileSync(path.join(__dirname, 'migrations.sql'), 'utf8');


const db = new sqlite3.Database(DB_FILE);


db.serialize(() => {
db.exec(MIGRATIONS, (err) => {
if (err) {
console.error('Migration error:', err);
process.exit(1);
}
console.log('Migrations applied');
db.close();
});
});