const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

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
`, (err) => {
if (err) {
console.error("Error creating rides table:", err.message);
} else {
console.log("Rides table is ready");
}
});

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
if (err) {
console.error("Error saving ride request:", err.message);
return res.status(500).json({
message: "Error saving ride request"
});}

console.log("Ride request saved:", this.lastID);

res.json({
message: "Ride request saved successfully",
rideId: this.lastID
}); }); });

// Grabs all rides so we can see what is in the database
app.get("/rides", (req, res) => {
db.all("SELECT * FROM rides", [], (err, rows) => {
if (err) {
console.error("Error fetching rides:", err.message);
return res.status(500).json({
message: "Error fetching rides"
});}

res.json(rows);
}); });

// Updates an existing ride 
app.put("/rides/:id", (req, res) => {
const id = req.params.id;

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
message: "Error updatting ride"
});}

res.json({
message: "Ride updated successfully"
}); }); });

// Deletes a ride
app.delete("/rides/:id", (req, res) => {
const id = req.params.id;

db.run("DELETE FROM rides WHERE id = ?", [id], function (err) {
if (err) { console.error("Error deleting ride:", err.message);
return res.status(500).json({ message: "Error deleting ride" }); }

res.json({
message: "Ride deleted successfully"
}); }); });

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`); });