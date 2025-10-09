import mysql from "mysql2";

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",   // XAMPP runs MySQL locally
  user: "root",        // default XAMPP MySQL username
  password: "",        // default XAMPP MySQL password is empty
  database: "users",    // your database name
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL database (users)");
});

export default db;
