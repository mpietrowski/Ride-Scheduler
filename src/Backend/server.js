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

// Points to the database
const dbPath = path.join(__dirname, "database", "rideScheduler.db");

// Connects to the database
const db = new sqlite3.Database(dbPath, (err) => {
if (err) {
console.error("Error connecting to SQLite database:", err.message);
} else {
console.log("Connected to SQLite database");
}
});

// Used to verify JSON web tokens - Project 3 Fix
const JWT_SECRET = "rideschedulersecret";

// Runs the database setup in order - Project 3 Fix
db.serialize(() => {

// Creates the rides table if not there
db.run(`
CREATE TABLE IF NOT EXISTS rides (
id INTEGER PRIMARY KEY AUTOINCREMENT,
userId INTEGER,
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
destinationZip TEXT,
status TEXT DEFAULT 'pending',
approvalNotes TEXT,
deniedReason TEXT,
cancelledBy TEXT,
paymentMethod TEXT,
paymentStatus TEXT DEFAULT 'unpaid',
createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
)
`, (err) => {
if (err) {
console.error("Error creating rides table:", err.message);
} else {
console.log("Rides table is ready");
}
});

// Creates the users table - Project 3 Addition
db.run(`
CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY AUTOINCREMENT,
username TEXT UNIQUE,
password TEXT,
role TEXT DEFAULT 'rider',
isActive INTEGER DEFAULT 1
)
`, (err) => {
if (err) {
console.error("Error creating users:", err.message);
} else {
console.log("Users are ready");
}
});

// Creates rider profile and account details - Project 3 Fix
db.run(`
CREATE TABLE IF NOT EXISTS rider_profiles (
id INTEGER PRIMARY KEY AUTOINCREMENT,
userId INTEGER UNIQUE,
firstName TEXT,
lastName TEXT,
phoneNumber TEXT,
wheelchair INTEGER DEFAULT 0,
needsAssistance INTEGER DEFAULT 0,
hasAide INTEGER DEFAULT 0,
notes TEXT
)
`, (err) => {
if (err) {
console.error("Error creating rider profiles:", err.message);
} else {
console.log("Rider profiles are ready");
}
});

// Creates notifications so riders can see updates - Project 3 Fix
db.run(`
CREATE TABLE IF NOT EXISTS notifications (
id INTEGER PRIMARY KEY AUTOINCREMENT,
userId INTEGER,
rideId INTEGER,
message TEXT,
isRead INTEGER DEFAULT 0,
createdAt TEXT DEFAULT CURRENT_TIMESTAMP
)
`, (err) => {
if (err) {
console.error("Error creating notifications:", err.message);
} else {
console.log("Notifications are ready");
}
});

});

// Checks the token - Project 3 Addition
function authenticateToken(req, res, next) {
const authHeader = req.headers["authorization"];
const token = authHeader && authHeader.split(" ")[1];

if (!token) {
return res.status(401).json({
message: "No token provided"
});
}

jwt.verify(token, JWT_SECRET, (err, user) => {
if (err) {
return res.status(403).json({
message: "Invalid token"
});
}

req.user = user;
next();
});
}

// Checks if the logged in user is an admin - Project 3 Fix
function requireAdmin(req, res, next) {
if (req.user.role !== "admin") {
return res.status(403).json({
message: "Admin access is required"
});
}

next();
}

// Makes a notification for the rider - Project 3 Fix
function createNotification(userId, rideId, message) {
db.run(
"INSERT INTO notifications (userId, rideId, message, isRead) VALUES (?, ?, ?, ?)",
[userId, rideId, message, 0],
(err) => {
if (err) {
console.error("Error creating notification:", err.message);
}
}
);
}

// Below is additions for Project 3
// Creates a new user account
app.post("/register", async (req, res) => {
const {
username,
password,
role,
firstName,
lastName,
phoneNumber,
wheelchair,
needsAssistance,
hasAide,
notes
} = req.body;

// Checks both username and password
if (!username || !password) {
return res.status(400).json({
message: "Username and password are required"
});
}

// Keeps role simple for this project - Project 3 Fix
const newRole = role === "admin" ? "admin" : "rider";

try {
const hashedPassword = await bcrypt.hash(password, 10);

db.run(
"INSERT INTO users (username, password, role, isActive) VALUES (?, ?, ?, 1)",
[username, hashedPassword, newRole],
function (err) {
if (err) {
console.error("Error creating user:", err.message);
return res.status(500).json({
message: "Error creating user or username already exists"
});
}

const newUserId = this.lastID;

// Creates a profile row at signup - Project 3 Fix
db.run(
`INSERT INTO rider_profiles (
userId,
firstName,
lastName,
phoneNumber,
wheelchair,
needsAssistance,
hasAide,
notes
) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
[
newUserId,
firstName || "",
lastName || "",
phoneNumber || "",
wheelchair ? 1 : 0,
needsAssistance ? 1 : 0,
hasAide ? 1 : 0,
notes || ""
],
(profileErr) => {
if (profileErr) {
console.error("Error creating rider profile:", profileErr.message);
return res.status(500).json({
message: "User created but profile could not be updated"
});
}

res.json({
message: "User created successfully",
userId: newUserId
});
}
);
}
);
} catch (error) {
console.error("Error creating password:", error.message);
res.status(500).json({
message: "Error creating user"
});
}
});

// Project 3 Addition - Login route
// Logs a user in
app.post("/login", (req, res) => {
const { username, password } = req.body;

// Checks if user name and password were entered
if (!username || !password) {
return res.status(400).json({
message: "Username and password are required"
});
}

db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
if (err) {
console.error("Error finding user:", err.message);
return res.status(500).json({
message: "Error logging in"
});
}

if (!user) {
return res.status(401).json({
message: "Invalid username or password"
});
}

// Blocks inactive accounts - Project 3 Fix
if (user.isActive === 0) {
return res.status(403).json({
message: "This account has been deactivated"
});
}

try {
const passwordMatch = await bcrypt.compare(password, user.password);

if (!passwordMatch) {
return res.status(401).json({
message: "Invalid username or password"
});
}

const token = jwt.sign(
{
id: user.id,
username: user.username,
role: user.role
},
JWT_SECRET,
{ expiresIn: "8h" }
);

res.json({
message: "Login successful",
token: token,
username: user.username,
role: user.role
});
} catch (error) {
console.error("Error checking password:", error.message);
res.status(500).json({
message: "Error logging in"
});
}
});
});

// Loads data for a logged in user - Project 3 Addition
app.get("/dashboard", authenticateToken, (req, res) => {
res.json({
message: "Dashboard loaded successfully",
user: req.user
});
});

// Gets the logged in user and profile info - Project 3 Fix
app.get("/me", authenticateToken, (req, res) => {
db.get(
`SELECT
u.id,
u.username,
u.role,
u.isActive,
p.firstName,
p.lastName,
p.phoneNumber,
p.wheelchair,
p.needsAssistance,
p.hasAide,
p.notes
FROM users u
LEFT JOIN rider_profiles p ON u.id = p.userId
WHERE u.id = ?`,
[req.user.id],
(err, row) => {
if (err) {
console.error("Error loading profile:", err.message);
return res.status(500).json({
message: "Error loading profile"
});
}

res.json(row);
}
);
});

// Lets a rider update account details and rider notes - Project 3 Fix
app.put("/profile", authenticateToken, (req, res) => {
const {
firstName,
lastName,
phoneNumber,
wheelchair,
needsAssistance,
hasAide,
notes
} = req.body;

db.run(
`UPDATE rider_profiles SET
firstName = ?,
lastName = ?,
phoneNumber = ?,
wheelchair = ?,
needsAssistance = ?,
hasAide = ?,
notes = ?
WHERE userId = ?`,
[
firstName || "",
lastName || "",
phoneNumber || "",
wheelchair ? 1 : 0,
needsAssistance ? 1 : 0,
hasAide ? 1 : 0,
notes || "",
req.user.id
],
function (err) {
if (err) {
console.error("Error updating profile:", err.message);
return res.status(500).json({
message: "Error updating profile"
});
}

res.json({
message: "Profile updated successfully"
});
}
);
});

// Lets a logged in user change their password - Project 3 Addition
app.put("/change-password", authenticateToken, async (req, res) => {
const { currentPassword, newPassword } = req.body;

// Checks both password fields - Project 3 Addition
if (!currentPassword || !newPassword) {
return res.status(400).json({
message: "Current password and new password are required"
});
}

db.get("SELECT * FROM users WHERE id = ?", [req.user.id], async (err, user) => {
if (err) {
console.error("Error finding user:", err.message);
return res.status(500).json({
message: "Error changing password"
});
}

if (!user) {
return res.status(404).json({
message: "User not found"
});
}

try {
const passwordMatch = await bcrypt.compare(currentPassword, user.password);

if (!passwordMatch) {
return res.status(401).json({
message: "Current password is incorrect"
});
}

const hashedNewPassword = await bcrypt.hash(newPassword, 10);

db.run(
"UPDATE users SET password = ? WHERE id = ?",
[hashedNewPassword, req.user.id],
function (updateErr) {
if (updateErr) {
console.error("Error updating password:", updateErr.message);
return res.status(500).json({
message: "Error updating password"
});
}

res.json({
message: "Password updated successfully"
});
}
);
} catch (error) {
console.error("Error changing password:", error.message);
res.status(500).json({
message: "Error changing password"
});
}
});
});

// Adds a basic forgot password flow for class requirements - Project 3 Fix
app.put("/forgot-password", async (req, res) => {
const { username, newPassword } = req.body;

if (!username || !newPassword) {
return res.status(400).json({
message: "Username and new password are required"
});
}

db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
if (err) {
console.error("Error finding the user for password reset:", err.message);
return res.status(500).json({
message: "Error resetting password"
});
}

if (!user) {
return res.status(404).json({
message: "User not found"
});
}

try {
const hashedNewPassword = await bcrypt.hash(newPassword, 10);

db.run(
"UPDATE users SET password = ? WHERE id = ?",
[hashedNewPassword, user.id],
function (updateErr) {
if (updateErr) {
console.error("Error resetting password:", updateErr.message);
return res.status(500).json({
message: "Error resetting password"
});
}

res.json({
message: "Password reset successfully"
});
}
);
} catch (error) {
console.error("Error resetting password:", error.message);
res.status(500).json({
message: "Error resetting password"
});
}
});
});

// Saves the ride request into the database
app.post("/rides", authenticateToken, (req, res) => {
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
destinationZip,
paymentMethod
} = req.body;

const sql = `
INSERT INTO rides (
userId,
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
destinationZip,
status,
paymentMethod,
paymentStatus,
updatedAt
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`;

const values = [
req.user.id,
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
"pending",
paymentMethod || "",
paymentMethod ? "pending" : "unpaid"
];

db.run(sql, values, function (err) {
if (err) {
console.error("Error saving ride request:", err.message);
return res.status(500).json({
message: "Error saving ride request"
});
}

console.log("Ride request saved:", this.lastID);

// Creates a notification after submission - Project 3 Fix
createNotification(
req.user.id,
this.lastID,
"Your ride request was submitted and is being reviewed."
);

res.json({
message: "Ride request saved successfully",
rideId: this.lastID
});
});
});

// Grabs all rides so we can see what is in the database
app.get("/rides", authenticateToken, requireAdmin, (req, res) => {
db.all("SELECT * FROM rides", [], (err, rows) => {
if (err) {
console.error("Error finding rides:", err.message);
return res.status(500).json({
message: "Error finding rides"
});
}

res.json(rows);
});
});

// Gets the rides only for the logged in rider - Project 3 Fix
app.get("/my-rides", authenticateToken, (req, res) => {
db.all(
"SELECT * FROM rides WHERE userId = ? ORDER BY createdAt DESC",
[req.user.id],
(err, rows) => {
if (err) {
console.error("Error finding rides:", err.message);
return res.status(500).json({
message: "Error finding rides"
});
}

res.json(rows);
}
);
});

// Updates an existing ride
app.put("/rides/:id", authenticateToken, (req, res) => {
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
destinationZip,
paymentMethod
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
destinationZip = ?,
paymentMethod = ?,
updatedAt = CURRENT_TIMESTAMP
WHERE id = ? AND userId = ?`;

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
paymentMethod || "",
id,
req.user.id
];

db.run(sql, values, function (err) {
if (err) {
console.error("Error updating ride:", err.message);
return res.status(500).json({
message: "Error updating ride"
});
}

res.json({
message: "Ride updated successfully"
});
});
});

// Lets a rider cancel a ride - Project 3 Fix
app.put("/rides/:id/cancel", authenticateToken, (req, res) => {
const id = req.params.id;

db.get(
"SELECT * FROM rides WHERE id = ? AND userId = ?",
[id, req.user.id],
(err, ride) => {
if (err) {
console.error("Error finding the ride to cancel:", err.message);
return res.status(500).json({
message: "Error cancelling ride"
});
}

if (!ride) {
return res.status(404).json({
message: "Ride not found"
});
}

db.run(
`UPDATE rides SET
status = 'cancelled',
cancelledBy = 'user',
updatedAt = CURRENT_TIMESTAMP
WHERE id = ? AND userId = ?`,
[id, req.user.id],
function (updateErr) {
if (updateErr) {
console.error("Error cancelling ride:", updateErr.message);
return res.status(500).json({
message: "Error cancelling ride"
});
}

createNotification(
req.user.id,
id,
"Your ride has been cancelled."
);

res.json({
message: "Ride cancelled successfully"
});
}
);
}
);
});

// Deletes a ride
app.delete("/rides/:id", authenticateToken, (req, res) => {
const id = req.params.id;

db.run(
"DELETE FROM rides WHERE id = ? AND userId = ?",
[id, req.user.id],
function (err) {
if (err) {
console.error("Error deleting ride:", err.message);
return res.status(500).json({
message: "Error deleting ride"
});
}

res.json({
message: "Ride deleted successfully"
});
}
);
});

// Shows admin all rides by status - Project 3 Fix
app.get("/admin/rides", authenticateToken, requireAdmin, (req, res) => {
const status = req.query.status;

let sql = `
SELECT
rides.*,
users.username
FROM rides
LEFT JOIN users ON rides.userId = users.id`;

const values = [];

if (status) {
sql += " WHERE rides.status = ?";
values.push(status);
}

sql += " ORDER BY rides.createdAt DESC";

db.all(sql, values, (err, rows) => {
if (err) {
console.error("Error finding admin rides:", err.message);
return res.status(500).json({
message: "Error fetching admin rides"
});
}

res.json(rows);
});
});

// Lets admin approve, deny, or update ride status - Project 3 Fix
app.put("/admin/rides/:id/status", authenticateToken, requireAdmin, (req, res) => {
const id = req.params.id;
const { status, approvalNotes, deniedReason } = req.body;

if (!status) {
return res.status(400).json({
message: "Ride status is required"
});
}

db.get("SELECT * FROM rides WHERE id = ?", [id], (err, ride) => {
if (err) {
console.error("Error finding ride:", err.message);
return res.status(500).json({
message: "Error updating ride status"
});
}

if (!ride) {
return res.status(404).json({
message: "Ride not found"
});
}

db.run(
`UPDATE rides SET
status = ?,
approvalNotes = ?,
deniedReason = ?,
updatedAt = CURRENT_TIMESTAMP
WHERE id = ?`,
[
status,
approvalNotes || "",
deniedReason || "",
id
],
function (updateErr) {
if (updateErr) {
console.error("Error updating ride status:", updateErr.message);
return res.status(500).json({
message: "Error updating ride status"
});
}

let notificationMessage = "Your ride status has been updated.";

if (status === "confirmed") {
notificationMessage = "Your ride has been approved.";
}

if (status === "denied") {
notificationMessage = "Your ride was denied.";
}

if (status === "in_progress") {
notificationMessage = "Your vehicle is now en route.";
}

if (status === "completed") {
notificationMessage = "Your ride has been completed.";
}

createNotification(ride.userId, id, notificationMessage);

res.json({
message: "Ride updated successfully"
});
}
);
});
});

// Lets admin view the user accounts - Project 3 Fix
app.get("/admin/users", authenticateToken, requireAdmin, (req, res) => {
db.all(
`SELECT
u.id,
u.username,
u.role,
u.isActive,
p.firstName,
p.lastName,
p.phoneNumber,
p.wheelchair,
p.needsAssistance,
p.hasAide,
p.notes
FROM users u
LEFT JOIN rider_profiles p ON u.id = p.userId
ORDER BY u.username`,
[],
(err, rows) => {
if (err) {
console.error("Error fetching users:", err.message);
return res.status(500).json({
message: "Error fetching users"
});
}

res.json(rows);
}
);
});

// Lets admin deactivate an account - Project 3 Fix
app.put("/admin/users/:id/deactivate", authenticateToken, requireAdmin, (req, res) => {
const id = req.params.id;

db.run(
"UPDATE users SET isActive = 0 WHERE id = ?",
[id],
function (err) {
if (err) {
console.error("Error deactivating user:", err.message);
return res.status(500).json({
message: "Error deactivating user"
});
}

res.json({
message: "User deactivated successfully"
});
}
);
});

// Gets notifications for the logged in rider - Project 3 Fix
app.get("/notifications", authenticateToken, (req, res) => {
db.all(
"SELECT * FROM notifications WHERE userId = ? ORDER BY createdAt DESC",
[req.user.id],
(err, rows) => {
if (err) {
console.error("Error getting notifications:", err.message);
return res.status(500).json({
message: "Error getting notifications"
});
}

res.json(rows);
}
);
});

// Lets the user mark a notification as read - Project 3 Fix
app.put("/notifications/:id/read", authenticateToken, (req, res) => {
const id = req.params.id;

db.run(
"UPDATE notifications SET isRead = 1 WHERE id = ? AND userId = ?",
[id, req.user.id],
function (err) {
if (err) {
console.error("Error marking notification as read:", err.message);
return res.status(500).json({
message: "Error marking notification as read"
});
}

res.json({
message: "Notification updated successfully"
});
}
);
});

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});