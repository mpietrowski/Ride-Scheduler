const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Handles Password - Project 3
const bcrypt = require("bcrypt");

// Handles Login Token - Project 3
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 3000;

// Lets the frontend talk to the backend
app.use(cors());

// Lets the server read json data from the form
app.use(express.json());

// Points to the database file
const dbPath = path.join(__dirname, "database", "rideScheduler.db");

// Connects to the SQLite database
const db = new sqlite3.Database(dbPath, (err) => {
if (err) {
console.error("Error connecting to SQLite database:", err.message);
} else {
console.log("Connected to SQLite database");
}
});

// Creates the rides table if not there
db.run(`
CREATE TABLE IF NOT EXISTS rides (
id INTEGER PRIMARY KEY AUTOINCREMENT,
firstName TEXT,
lastName TEXT,
phoneNumber TEXT,
pickupAddress TEXT,
pickupCity TEXT,
pickupState TEXT,
pickupZip TEXT,
pickupDate TEXT,
pickupTime TEXT,
wheelchair INTEGER,
needsAssistance INTEGER,
hasAide INTEGER,
destinationAddress TEXT,
destinationCity TEXT,
destinationState TEXT,
destinationZip TEXT
)
`, (err) => { if (err) { console.error("Error creating rides table:", err.message);
} else { console.log("Rides table is ready"); } });

// Creates the users table - Project 3 Addition
db.run(`
CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY AUTOINCREMENT,
username TEXT UNIQUE,
password TEXT
)
`, (err) => { if (err) { console.error("Error creating users table:", err.message);
} else { console.log("Users table is ready"); } });

// Saves the ride request into the database
app.post("/rides", (req, res) => {
const {
firstName,
lastName,
phoneNumber,
pickupAddress,
pickupCity,
pickupState,
pickupZip,
pickupDate,
pickupTime,
wheelchair,
needsAssistance,
hasAide,
destinationAddress,
destinationCity,
destinationState,
destinationZip
} = req.body;

const sql = `
INSERT INTO rides (
firstName,
lastName,
phoneNumber,
pickupAddress,
pickupCity,
pickupState,
pickupZip,
pickupDate,
pickupTime,
wheelchair,
needsAssistance,
hasAide,
destinationAddress,
destinationCity,
destinationState,
destinationZip
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

const values = [
firstName,
lastName,
phoneNumber,
pickupAddress,
pickupCity,
pickupState,
pickupZip,
pickupDate,
pickupTime,
wheelchair ? 1 : 0,
needsAssistance ? 1 : 0,
hasAide ? 1 : 0,
destinationAddress,
destinationCity,
destinationState,
destinationZip ];

db.run(sql, values, function (err) {
if (err) { console.error("Error saving ride request:", err.message);
return res.status(500).json({
message: "Error saving ride request" });}

console.log("Ride request saved:", this.lastID);

res.json({ message: "Ride request saved successfully",
rideId: this.lastID }); }); });

// Grabs all rides so we can see what is in the database
app.get("/rides", (req, res) => {
db.all("SELECT * FROM rides", [], (err, rows) => {
if (err) { console.error("Error fetching rides:", err.message);
return res.status(500).json({ message: "Error fetching rides" });}

res.json(rows); }); });

// Updates an existing ride 
app.put("/rides/:id", (req, res) => { const id = req.params.id;

const {
firstName,
lastName,
phoneNumber,
pickupAddress,
pickupCity,
pickupState,
pickupZip,
pickupDate,
pickupTime,
wheelchair,
needsAssistance,
hasAide,
destinationAddress,
destinationCity,
destinationState,
destinationZip
} = req.body;

const sql = `
UPDATE rides SET
firstName = ?,
lastName = ?,
phoneNumber = ?,
pickupAddress = ?,
pickupCity = ?,
pickupState = ?,
pickupZip = ?,
pickupDate = ?,
pickupTime = ?,
wheelchair = ?,
needsAssistance = ?,
hasAide = ?,
destinationAddress = ?,
destinationCity = ?,
destinationState = ?,
destinationZip = ?
WHERE id = ? `;

const values = [
firstName,
lastName,
phoneNumber,
pickupAddress,
pickupCity,
pickupState,
pickupZip,
pickupDate,
pickupTime,
wheelchair ? 1 : 0,
needsAssistance ? 1 : 0,
hasAide ? 1 : 0,
destinationAddress,
destinationCity,
destinationState,
destinationZip,
id ];

db.run(sql, values, function (err) {
if (err) { console.error("Error updating ride:", err.message);
return res.status(500).json({
message: "Error updatting ride" });}

res.json({ message: "Ride updated successfully" }); }); });

// Deletes a ride
app.delete("/rides/:id", (req, res) => {
const id = req.params.id;

db.run("DELETE FROM rides WHERE id = ?", [id], function (err) {
if (err) { console.error("Error deleting ride:", err.message);
return res.status(500).json({ message: "Error deleting ride" }); }

res.json({ message: "Ride deleted successfully" }); }); });

// Checks the token - Project 3 addition
function authenticateToken(req, res, next) {
const authHeader = req.headers["authorization"];
const token = authHeader && authHeader.split(" ")[1];

if (!token) { return res.status(401).json({
message: "No token provided" }); }

jwt.verify(token, "rideschedulersecret", (err, user) => {
if (err) { return res.status(403).json({ message: "Invalid token" }); }

req.user = user;
next(); }); }

//Below is additions for Project 3
// Creates a new user account 
app.post("/register", async (req, res) => {
const { username, password } = req.body;

// Checks both username and password
if (!username || !password) {
return res.status(400).json({
message: "Username and password are required" });}

// Hashes the password before saving it
try { const hashedPassword = await bcrypt.hash(password, 10);

db.run(
"INSERT INTO users (username, password) VALUES (?, ?)",
[username, hashedPassword],
function (err) { if (err) { console.error("Error creating user:", err.message);
return res.status(500).json({ message: "Error creating user or username already exists" }); }

res.json({ message: "User created successfully",
userId: this.lastID }); } ); } catch (error) { console.error("Error hashing password:", error.message);
res.status(500).json({ message: "Error creating user" }); } });

// Project 3 Addition - Login route
// Logs a user in
app.post("/login", (req, res) => {
const { username, password } = req.body;

// Checks if user name and password were entered
if (!username || !password) { return res.status(400).json({ message: "Username and password are required" }); }

db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
if (err) { console.error("Error finding user:", err.message);
return res.status(500).json({ message: "Error logging in" }); }

if (!user) { return res.status(401).json({ message: "Invalid username or password" }); }

// Compares the password entered to the saved password
try { const passwordMatch = await bcrypt.compare(password, user.password);

if (!passwordMatch) {
return res.status(401).json({ message: "Invalid username or password" }); }

const token = jwt.sign(
{ id: user.id, username: user.username },
"rideschedulersecret",
{ expiresIn: "1h" } );

res.json({ message: "Login successful",
token: token,
username: user.username
}); } catch (error) { console.error("Error checking password:", error.message);
res.status(500).json({ message: "Error logging in" }); } }); });

// Loads data for a logged in user - Project 3 Addition
app.get("/dashboard", authenticateToken, (req, res) => {
res.json({ message: "Dashboard loaded successfully",
user: req.user }); });

// Lets a logged in user change their password - Project 3 addition
app.put("/change-password", authenticateToken, async (req, res) => {
const { currentPassword, newPassword } = req.body;

// Checks both password fields - Project 3 addion
if (!currentPassword || !newPassword) {
return res.status(400).json({
message: "Current password and new password are required" }); }

db.get("SELECT * FROM users WHERE id = ?", [req.user.id], async (err, user) => {
if (err) { console.error("Error finding user:", err.message);
return res.status(500).json({ message: "Error changing password" }); }

if (!user) {
return res.status(404).json({ message: "User not found" }); }

// Compares the old password before changing it - Project 3 Addition
try { const passwordMatch = await bcrypt.compare(currentPassword, user.password);

if (!passwordMatch) {
return res.status(401).json({ message: "Current password is incorrect"
}); }

// Hashes the new password before saving it - Project 3 Addition
const hashedNewPassword = await bcrypt.hash(newPassword, 10);

db.run(
"UPDATE users SET password = ? WHERE id = ?",
[hashedNewPassword, req.user.id],
function (err) {
if (err) {
console.error("Error updating password:", err.message);
return res.status(500).json({ message: "Error updating password" });
}

res.json({
message: "Password updated successfully"
}); } );

} catch (error) {
console.error("Error changing password:", error.message);
res.status(500).json({
message: "Error changing password"
}); } }); });

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`); });