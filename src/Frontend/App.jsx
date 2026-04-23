import { useEffect, useState } from "react";
import "./App.css";
function App() {

// Keeps the api url in one place - Project 3 Fix
const API_URL = "http://localhost:3000";

// Tracks login form data - Project 3 Addition
const [loginData, setLoginData] = useState({
username: "",
password: ""
});

// Tracks register form data - Project 3 Fix
const [registerData, setRegisterData] = useState({
username: "",
password: "",
firstName: "",
lastName: "",
phoneNumber: "",
wheelchair: false,
needsAssistance: false,
hasAide: false,
notes: "" });

// Tracks forgot password - Project 3 Fix
const [forgotPasswordData, setForgotPasswordData] = useState({
username: "",
newPassword: "" });

// Tracks password change - Project 3 Addition
const [passwordData, setPasswordData] = useState({
currentPassword: "",
newPassword: "" });

// Tracks logged status - Project 3 Addition
const [isLoggedIn, setIsLoggedIn] = useState(false);

// Tracks current user who is logged in - Project 3 Fix
const [currentUser, setCurrentUser] = useState(null);

// Tracks page after login - Project 3 Fix
const [currentView, setCurrentView] = useState("dashboard");

// Shows the register screen - Project 3 Addition
const [showRegister, setShowRegister] = useState(false);

// Shows forgot password screen - Project 3 Fix
const [showForgotPassword, setShowForgotPassword] = useState(false);

// Shows user the change password screen - Project 3 Addition
const [showChangePassword, setShowChangePassword] = useState(false);

// Tracks the rider profiles data - Project 3 Fix
const [profileData, setProfileData] = useState({
firstName: "",
lastName: "",
phoneNumber: "",
wheelchair: false,
needsAssistance: false,
hasAide: false,
notes: "" });

// Stores the data from the ride form 
const [formData, setFormData] = useState({
firstName: "",
lastName: "",
phoneNumber: "",
pickupAddress: "",
pickupCity: "",
pickupState: "",
pickupZip: "",
pickupDate: "",
pickupTime: "",
wheelchair: false,
needsAssistance: false,
hasAide: false,
destinationAddress: "",
destinationCity: "",
destinationState: "",
destinationZip: "",
paymentMethod: ""
});

// Stores validation errors  
const [errors, setErrors] = useState({
firstName: "",
lastName: "",
phoneNumber: "",
pickupCity: "",
pickupZip: "",
destinationCity: "",
destinationZip: ""
});

// Tracks the riders rides - Project 3 Fix
const [myRides, setMyRides] = useState([]);

// Tracks rider notifications - Project 3 Fix
const [notifications, setNotifications] = useState([]);

// Tracks admin rides - Project 3 Fix
const [adminRides, setAdminRides] = useState([]);

// Tracks the admin status  - Project 3 Fix
const [adminStatusFilter, setAdminStatusFilter] = useState("");

// Tracks form feedback - Project 3 Fix
const [message, setMessage] = useState("");

// Times we are in operation
const timeOptions = [
"6:00 AM", "6:15 AM", "6:30 AM", "6:45 AM",
"7:00 AM", "7:15 AM", "7:30 AM", "7:45 AM",
"8:00 AM", "8:15 AM", "8:30 AM", "8:45 AM",
"9:00 AM", "9:15 AM", "9:30 AM", "9:45 AM",
"10:00 AM", "10:15 AM", "10:30 AM", "10:45 AM",
"11:00 AM", "11:15 AM", "11:30 AM", "11:45 AM",
"12:00 PM", "12:15 PM", "12:30 PM", "12:45 PM",
"1:00 PM", "1:15 PM", "1:30 PM", "1:45 PM",
"2:00 PM", "2:15 PM", "2:30 PM", "2:45 PM",
"3:00 PM", "3:15 PM", "3:30 PM", "3:45 PM",
"4:00 PM", "4:15 PM", "4:30 PM", "4:45 PM",
"5:00 PM"
];

// These are the states we travel to
const states = [
"", "IL", "MO", "IN", "KY"
];

// Checks local storage when the app loads - Project 3 Addition
useEffect(() => {
const savedToken = localStorage.getItem("token");

if (savedToken) {
setIsLoggedIn(true);
loadUserData();
}
}, []);

// Reloads the dashboard data when data changes - Project 3 Fix
useEffect(() => {
if (isLoggedIn && currentUser && currentUser.role === "admin" && currentView === "admin") {
loadAdminRides(adminStatusFilter);
}
}, [adminStatusFilter, isLoggedIn, currentUser, currentView]);

// Helps keep the header clean - Project 3 Fix
function getAuthHeaders() {
const token = localStorage.getItem("token");

return {
"Content-Type": "application/json",
"Authorization": `Bearer ${token}`
};
}

// Loads the user and dashboard data - Project 3 Fix
function loadUserData() {
fetch(`${API_URL}/me`, {
method: "GET",
headers: getAuthHeaders()
})
.then((response) => {
if (!response.ok) {
throw new Error("Unable to find user");
}
return response.json();
})
.then((data) => { setCurrentUser(data);

const newProfileData = {
firstName: data.firstName || "",
lastName: data.lastName || "",
phoneNumber: data.phoneNumber || "",
wheelchair: Boolean(data.wheelchair),
needsAssistance: Boolean(data.needsAssistance),
hasAide: Boolean(data.hasAide),
notes: data.notes || ""
};

setProfileData(newProfileData);

// Fills the rider form from profile to save time - Project 3 Fix
setFormData((previousFormData) => ({
...previousFormData,
firstName: data.firstName || "",
lastName: data.lastName || "",
phoneNumber: data.phoneNumber || "",
wheelchair: Boolean(data.wheelchair),
needsAssistance: Boolean(data.needsAssistance),
hasAide: Boolean(data.hasAide) }));

setIsLoggedIn(true);
setCurrentView("dashboard");

loadMyRides();
loadNotifications();

if (data.role === "admin") { loadAdminRides(adminStatusFilter);
} })
.catch((error) => {
console.error("Error loading user data:", error);
localStorage.removeItem("token");
setIsLoggedIn(false);
setCurrentUser(null);
}); }

// Loads rides for the rider dashboard - Project 3 Fix
function loadMyRides() {
fetch(`${API_URL}/my-rides`, { method: "GET",
headers: getAuthHeaders() })
.then((response) => response.json())
.then((data) => {
setMyRides(Array.isArray(data) ? data : []);
})
.catch((error) => { console.error("Error loading rides:", error);
}); }

// Loads notifications for the rider - Project 3 Fix
function loadNotifications() { fetch(`${API_URL}/notifications`, {
method: "GET",
headers: getAuthHeaders() })
.then((response) => response.json())
.then((data) => {
setNotifications(Array.isArray(data) ? data : []);
})
.catch((error) => { console.error("Error loading notifications:", error); });
}

// Loads rides for the admin dashboard - Project 3 Fix
function loadAdminRides(status = "") {
let url = `${API_URL}/admin/rides`;

if (status) { url = `${API_URL}/admin/rides?status=${status}`; }

fetch(url, {
method: "GET",
headers: getAuthHeaders()
})
.then((response) => response.json())
.then((data) => { setAdminRides(Array.isArray(data) ? data : []); })
.catch((error) => {
console.error("Error loading the admin rides:", error);
}); }

// Handles any login changes - Project 3 Addition
function handleLoginChange(event) {
const { name, value } = event.target;

setLoginData({
...loginData,
[name]: value
}); }

// Handles the register changes - Project 3 Addition
function handleRegisterChange(event) {
const { name, value, type, checked } = event.target;

setRegisterData({
...registerData,
[name]: type === "checkbox" ? checked : value
}); }

// Handles any of the forgot password changes - Project 3 Fix
function handleForgotPasswordChange(event) {
const { name, value } = event.target;

setForgotPasswordData({
...forgotPasswordData,
[name]: value }); }

// Handles the password change - Project 3 Addition
function handlePasswordChange(event) {
const { name, value } = event.target;

setPasswordData({
...passwordData,
[name]: value
});
}

// Handles profile changes - Project 3 Fix
function handleProfileChange(event) {
const { name, value, type, checked } = event.target;
let newValue = type === "checkbox" ? checked : value;
if (name === "firstName" || name === "lastName") { newValue = value.replace(/[^a-zA-Z\s]/g, "");}
if (name === "phoneNumber") { newValue = formatPhoneNumber(value); }
setProfileData({
...profileData,
[name]: newValue
}); }

// Creates a new account - Project 3 Addition
function handleRegisterSubmit() {
setMessage("");

fetch(`${API_URL}/register`, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(registerData)
})
.then((response) => response.json())
.then((data) => {
if (data.message === "User created successfully") {
alert("User created successfully");

setRegisterData({
username: "",
password: "",
firstName: "",
lastName: "",
phoneNumber: "",
wheelchair: false,
needsAssistance: false,
hasAide: false,
notes: ""
});

setShowRegister(false);
} else {
alert(data.message);
}
})
.catch((error) => {
console.error("Error creating user:", error);
alert("Something went wrong while creating the user");
}); }

// Logs the user in - Project 3 Addition
function handleLoginSubmit() {
setMessage("");

fetch(`${API_URL}/login`, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(loginData)
})
.then((response) => response.json())
.then((data) => {
if (data.token) {
alert("Login successful");
localStorage.setItem("token", data.token);

setLoginData({
username: "",
password: ""
});

setIsLoggedIn(true);
loadUserData();
} else { alert(data.message); } })
.catch((error) => {
console.error("Error logging in:", error);
alert("Something went wrong while logging in");
}); }

// Resets password from the login screen - Project 3 Fix
function handleForgotPasswordSubmit() {
fetch(`${API_URL}/forgot-password`, {
method: "PUT",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(forgotPasswordData) })
.then((response) => response.json())
.then((data) => {
if (data.message === "Password reset successfully") { alert("Password reset successfully");

setForgotPasswordData({
username: "",
newPassword: "" });

setShowForgotPassword(false);
} else { alert(data.message); } })
.catch((error) => { console.error("Error resetting password:", error);
alert("Something went wrong while resetting the password"); }); }

// Changes the user password - Project 3 Addition
function handleChangePasswordSubmit() {
fetch(`${API_URL}/change-password`, {
method: "PUT",
headers: getAuthHeaders(),
body: JSON.stringify(passwordData)
})
.then((response) => response.json())
.then((data) => {
if (data.message === "Password updated successfully") {
alert("Password successfully updated ");

setPasswordData({
currentPassword: "",
newPassword: ""
});

setShowChangePassword(false);
} else { alert(data.message);
} })
.catch((error) => { console.error("Error updating password:", error);
alert("Something went wrong while updating your password");
}); }

// Saves rider profile and rider notes - Project 3 Fix
function handleProfileSubmit() { fetch(`${API_URL}/profile`, {
method: "PUT",
headers: getAuthHeaders(),
body: JSON.stringify(profileData)
})
.then((response) => response.json())
.then((data) => { if (data.message === "Profile was updated successfully") {
alert("Profile updated successfully");
loadUserData();
} else { alert(data.message); }
})
.catch((error) => {
console.error("Error updating profile:", error);
alert("Something went wrong while updating the profile");
}); }

// Logs the user out - Project 3 Addition
function handleLogout() {
localStorage.removeItem("token");
setIsLoggedIn(false);
setCurrentUser(null);
setCurrentView("dashboard");
setShowRegister(false);
setShowForgotPassword(false);
setShowChangePassword(false);
setMyRides([]);
setNotifications([]);
setAdminRides([]);
}

// Formats the phone number while typing
function formatPhoneNumber(value) {
const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

if (digitsOnly.length <= 3) {
return digitsOnly; }

if (digitsOnly.length <= 6) { return `${digitsOnly.slice(0, 3)}-${digitsOnly.slice(3)}`; }

return `${digitsOnly.slice(0, 3)}-${digitsOnly.slice(3, 6)}-${digitsOnly.slice(6, 10)}`;
}

// Handles all ride form input changes
function handleChange(event) {
const { name, value, type, checked } = event.target;

if (type === "checkbox") {
setFormData({
...formData,
[name]: checked
});
return; }

let newValue = value;
let errorMessage = "";

if (name === "firstName" || name === "lastName" || name === "pickupCity" || name === "destinationCity") {
if (/[^a-zA-Z\s]/.test(value)) {
errorMessage = "Letters only";
}
newValue = value.replace(/[^a-zA-Z\s]/g, "");
}

if (name === "pickupZip" || name === "destinationZip") {
if (/[^0-9]/.test(value)) {
errorMessage = "Numbers only";
}
newValue = value.replace(/\D/g, "").slice(0, 5);
}

if (name === "phoneNumber") {
if (/[^0-9\s\-()]/.test(value)) {
errorMessage = "Numbers only";
}
newValue = formatPhoneNumber(value);

const digitsOnly = value.replace(/\D/g, "");
if (digitsOnly.length > 0 && digitsOnly.length < 10) {
errorMessage = "Enter a 10 digit phone number";
}
if (digitsOnly.length === 10) {
errorMessage = ""; } }

setFormData({
...formData,
[name]: newValue
});

setErrors({
...errors,
[name]: errorMessage
});
}

// Handles ride form submission
function handleSubmit(event) {
event.preventDefault();

const digitsOnlyPhone = formData.phoneNumber.replace(/\D/g, "");
const newErrors = {
...errors
};

if (digitsOnlyPhone.length !== 10) {
newErrors.phoneNumber = "Enter a 10 digit phone number";
}

setErrors(newErrors);

const hasErrors = Object.values(newErrors).some((error) => error !== "");
if (hasErrors) {
alert("Please fix the errors before submitting");
return;
}

fetch(`${API_URL}/rides`, {
method: "POST",
headers: getAuthHeaders(),
body: JSON.stringify(formData)
})
.then((response) => response.json())
.then((data) => {
if (data.rideId) {
alert("Ride request submitted successfully");

setFormData({
firstName: profileData.firstName || "",
lastName: profileData.lastName || "",
phoneNumber: profileData.phoneNumber || "",
pickupAddress: "",
pickupCity: "",
pickupState: "",
pickupZip: "",
pickupDate: "",
pickupTime: "",
wheelchair: profileData.wheelchair || false,
needsAssistance: profileData.needsAssistance || false,
hasAide: profileData.hasAide || false,
destinationAddress: "",
destinationCity: "",
destinationState: "",
destinationZip: "",
paymentMethod: ""
});

setErrors({
firstName: "",
lastName: "",
phoneNumber: "",
pickupCity: "",
pickupZip: "",
destinationCity: "",
destinationZip: ""
});

loadMyRides();
loadNotifications();
setCurrentView("myRides");
} else {
alert(data.message);
}
})
.catch((error) => {
console.error("Error saving the ride request:", error);
alert("Something went wrong while submitting the ride request");
});
}

// Cancels a ride for the rider - Project 3 Fix
function handleCancelRide(rideId) {
fetch(`${API_URL}/rides/${rideId}/cancel`, { method: "PUT",
headers: getAuthHeaders() })
.then((response) => response.json())
.then((data) => { alert(data.message);
loadMyRides();
loadNotifications(); })
.catch((error) => { console.error("Error cancelling ride:", error);
alert("Something went wrong while cancelling the ride"); });
}

// Updates ride status from admin dashboard - Project 3 Fix
function handleAdminStatusUpdate(rideId, status) {
let approvalNotes = "";
let deniedReason = "";

if (status === "confirmed") {
approvalNotes = "Ride approved";
}

if (status === "denied") {
deniedReason = "Ride denied";
}

fetch(`${API_URL}/admin/rides/${rideId}/status`, {
method: "PUT",
headers: getAuthHeaders(),
body: JSON.stringify({
status,
approvalNotes,
deniedReason
})
})
.then((response) => response.json())
.then((data) => {
alert(data.message);
loadAdminRides(adminStatusFilter);
})
.catch((error) => { console.error("Error updating ride status:", error);
alert("Something went wrong while updating the ride status"); }); }

// Marks a notification as read - Project 3 Fix
function handleMarkNotificationRead(notificationId) {
fetch(`${API_URL}/notifications/${notificationId}/read`, {
method: "PUT",
headers: getAuthHeaders()
}) .then((response) => response.json())
.then(() => { loadNotifications(); })
.catch((error) => { console.error("Error updating notification:", error);
}); }

// Shows login screen first - Project 3 Addition
if (!isLoggedIn) {
return (
<div className="page">
<div className="form-card">
<h1>Ride Scheduler Login</h1>
<p className="subtitle">Please log in to continue.</p>

{showRegister ? (
<div className="form-section">
<h2>Create Account</h2>

<div className="form-row">
<div className="form-group">
<label htmlFor="registerUsername">Username</label>
<input
type="text"
id="registerUsername"
name="username"
value={registerData.username}
onChange={handleRegisterChange}
placeholder="Create username"
/>
</div>

<div className="form-group">
<label htmlFor="registerPassword">Password</label>
<input
type="password"
id="registerPassword"
name="password"
value={registerData.password}
onChange={handleRegisterChange}
placeholder="Create password"
/>
</div>
</div>

<div className="form-row">
<div className="form-group">
<label htmlFor="registerFirstName">First Name</label>
<input
type="text"
id="registerFirstName"
name="firstName"
value={registerData.firstName}
onChange={handleRegisterChange}
placeholder="First name"
/>
</div>

<div className="form-group">
<label htmlFor="registerLastName">Last Name</label>
<input
type="text"
id="registerLastName"
name="lastName"
value={registerData.lastName}
onChange={handleRegisterChange}
placeholder="Last name"
/>
</div>

<div className="form-group">
<label htmlFor="registerPhoneNumber">Phone Number</label>
<input
type="text"
id="registerPhoneNumber"
name="phoneNumber"
value={registerData.phoneNumber}
onChange={handleRegisterChange}
placeholder="123-456-7890"
/>
</div>
</div>

<div className="rider-options">
<label className="options-title">Rider Needs</label>

<div className="checkbox-row">
<label className="checkbox-label">
<input
type="checkbox"
name="wheelchair"
checked={registerData.wheelchair}
onChange={handleRegisterChange}
/>
Wheelchair
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="needsAssistance"
checked={registerData.needsAssistance}
onChange={handleRegisterChange}
/>
Needs Assistance
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="hasAide"
checked={registerData.hasAide}
onChange={handleRegisterChange}
/>
Has An Aide
</label>
</div>
</div>

<div className="form-group">
<label htmlFor="registerNotes">Rider Notes</label>
<input
type="text"
id="registerNotes"
name="notes"
value={registerData.notes}
onChange={handleRegisterChange}
placeholder="Wheelchair use, assistance needs, or other notes"
/>
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleRegisterSubmit}
>
Register
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowRegister(false)}
>
Back To Login
</button>
</div>
</div>
) : showForgotPassword ? (
<div className="form-section">
<h2>Forgot Password</h2>

<div className="form-group">
<label htmlFor="forgotUsername">Username</label>
<input
type="text"
id="forgotUsername"
name="username"
value={forgotPasswordData.username}
onChange={handleForgotPasswordChange}
placeholder="Enter username"
/>
</div>

<div className="form-group">
<label htmlFor="forgotNewPassword">New Password</label>
<input
type="password"
id="forgotNewPassword"
name="newPassword"
value={forgotPasswordData.newPassword}
onChange={handleForgotPasswordChange}
placeholder="Enter new password"
/>
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleForgotPasswordSubmit}
>
Reset Password
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowForgotPassword(false)}
>
Back To Login
</button>
</div>
</div>
) : (
<div className="form-section">
<h2>Login</h2>

<div className="form-group">
<label htmlFor="loginUsername">Username</label>
<input
type="text"
id="loginUsername"
name="username"
value={loginData.username}
onChange={handleLoginChange}
placeholder="Enter username"
/>
</div>

<div className="form-group">
<label htmlFor="loginPassword">Password</label>
<input
type="password"
id="loginPassword"
name="password"
value={loginData.password}
onChange={handleLoginChange}
placeholder="Enter password"
/>
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleLoginSubmit}
>
Login
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowRegister(true)}
>
Create Account
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowForgotPassword(true)}
>
Forgot Password
</button>
</div>
</div>
)}
</div>
</div>
);
}

// Shows change password screen - Project 3 Addition
if (showChangePassword) {
return (
<div className="page">
<div className="form-card">
<h1>Change Password</h1>
<p className="subtitle">Enter your current password and your new password.</p>

<div className="form-section">
<div className="form-group">
<label htmlFor="currentPassword">Current Password</label>
<input
type="password"
id="currentPassword"
name="currentPassword"
value={passwordData.currentPassword}
onChange={handlePasswordChange}
placeholder="Enter current password"
/>
</div>

<div className="form-group">
<label htmlFor="newPassword">New Password</label>
<input
type="password"
id="newPassword"
name="newPassword"
value={passwordData.newPassword}
onChange={handlePasswordChange}
placeholder="Enter new password"
/>
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleChangePasswordSubmit}
>
Update Password
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowChangePassword(false)}
>
Back
</button>
</div>
</div>
</div>
</div>
);
}

// Shows the dashboard after login instead of just the form - Project 3 Fix
return (
<div className="page">
<div className="form-card">
<h1>Smart Ride Scheduler</h1>
<p className="subtitle">
Welcome {currentUser?.firstName ? currentUser.firstName : currentUser?.username}
</p>

<div className="bottom-buttons">
<button
type="button"
className="submit-btn"
onClick={() => setCurrentView("dashboard")}
> Dashboard
</button>

{currentUser?.role !== "admin" && (
<button
type="button"
className="submit-btn"
onClick={() => setCurrentView("requestRide")}
> Request Ride
</button>
)}

{currentUser?.role !== "admin" && (
<button
type="button"
className="submit-btn"
onClick={() => {
loadMyRides();
setCurrentView("myRides");
}}
> My Rides
</button>
)}

{currentUser?.role !== "admin" && (
<button
type="button"
className="submit-btn"
onClick={() => setCurrentView("profile")}
> My Account
</button>
)}

{currentUser?.role === "admin" && (
<button
type="button"
className="submit-btn"
onClick={() => {
loadAdminRides(adminStatusFilter);
setCurrentView("admin");
}}
> Admin Dashboard
</button>
)}

{currentUser?.role !== "admin" && (
<button
type="button"
className="submit-btn"
onClick={() => {
loadNotifications();
setCurrentView("notifications");
}}
> Notifications
</button>
)}

<button
type="button"
className="submit-btn"
onClick={() => setShowChangePassword(true)}
> Change Password
</button>

<button
type="button"
className="submit-btn"
onClick={handleLogout}
> Logout
</button>
</div>

{currentView === "dashboard" && (
<div className="form-section">
<h2>{currentUser?.role === "admin" ? "Admin Dashboard" : "Rider Dashboard"}</h2>

{currentUser?.role === "admin" ? (
<>
<p className="subtitle">Review the ride requests by status and update trips below.</p>

<div className="form-row">
<div className="form-group">
<label htmlFor="adminFilter">Filter By Status</label>
<select
id="adminFilter"
value={adminStatusFilter}
onChange={(event) => setAdminStatusFilter(event.target.value)}
>
<option value="">All Statuses</option>
<option value="pending">Pending</option>
<option value="confirmed">Confirmed</option>
<option value="denied">Denied</option>
<option value="in_progress">In Progress</option>
<option value="completed">Completed</option>
<option value="cancelled">Cancelled</option>
</select>
</div>
</div>

<p>Total rides shown: {adminRides.length}</p>
</>
) : (
<>
<p>Total ride requests: {myRides.length}</p>
<p>Unread notifications: {notifications.filter((notification) => notification.isRead === 0).length}</p>
<p>Use the menu above to request, manage, and track your rides.</p>
</>
)}
</div>
)}

{currentView === "profile" && currentUser?.role !== "admin" && (
<div className="form-section">
<h2>My Account</h2>

<div className="form-row">
<div className="form-group">
<label htmlFor="profileFirstName">First Name</label>
<input
type="text"
id="profileFirstName"
name="firstName"
value={profileData.firstName}
onChange={handleProfileChange}
placeholder="First name"
/>
</div>

<div className="form-group">
<label htmlFor="profileLastName">Last Name</label>
<input
type="text"
id="profileLastName"
name="lastName"
value={profileData.lastName}
onChange={handleProfileChange}
placeholder="Last name"
/>
</div>

<div className="form-group">
<label htmlFor="profilePhoneNumber">Phone Number</label>
<input
type="text"
id="profilePhoneNumber"
name="phoneNumber"
value={profileData.phoneNumber}
onChange={handleProfileChange}
placeholder="123-456-7890"
/>
</div>
</div>

<div className="rider-options">
<label className="options-title">Rider Needs</label>

<div className="checkbox-row">
<label className="checkbox-label">
<input
type="checkbox"
name="wheelchair"
checked={profileData.wheelchair}
onChange={handleProfileChange}
/>
Wheelchair
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="needsAssistance"
checked={profileData.needsAssistance}
onChange={handleProfileChange}
/>
Needs Assistance
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="hasAide"
checked={profileData.hasAide}
onChange={handleProfileChange}
/>
Has An Aide
</label>
</div>
</div>

<div className="form-group">
<label htmlFor="profileNotes">Rider Notes</label>
<input
type="text"
id="profileNotes"
name="notes"
value={profileData.notes}
onChange={handleProfileChange}
placeholder="Add rider notes here"
/>
</div>

<button
type="button"
className="submit-btn"
onClick={handleProfileSubmit}
>
Save Account Details
</button>
</div>
)}

{currentView === "requestRide" && currentUser?.role !== "admin" && (
<form className="ride-form" onSubmit={handleSubmit}>
<div className="form-section">
<h2>Rider Information</h2>

<div className="form-row">
<div className="form-group">
<label htmlFor="firstName">First Name</label>
<input
type="text"
id="firstName"
name="firstName"
value={formData.firstName}
onChange={handleChange}
placeholder="First name"
/> {errors.firstName && <span className="error-text">{errors.firstName}</span>} </div>

<div className="form-group">
<label htmlFor="lastName">Last Name</label>
<input
type="text"
id="lastName"
name="lastName"
value={formData.lastName}
onChange={handleChange}
placeholder="Last name"
/>
{errors.lastName && <span className="error-text">{errors.lastName}</span>}
</div>

<div className="form-group phone-group">
<label htmlFor="phoneNumber">Phone Number</label>
<input
type="tel"
id="phoneNumber"
name="phoneNumber"
value={formData.phoneNumber}
onChange={handleChange}
placeholder="123-456-7890"
/>
{errors.phoneNumber && <span className="error-text">{errors.phoneNumber}</span>}
</div> </div> </div>

<div className="form-section pickup-section">
<h2>Pickup Information</h2>

<div className="form-row">
<div className="form-group full-width">
<label htmlFor="pickupAddress">Pickup Address</label>
<input
type="text"
id="pickupAddress"
name="pickupAddress"
value={formData.pickupAddress}
onChange={handleChange}
placeholder="Enter pickup address"
/>
</div>
</div>

<div className="form-row">
<div className="form-group">
<label htmlFor="pickupCity">Pickup City</label>
<input
type="text"
id="pickupCity"
name="pickupCity"
value={formData.pickupCity}
onChange={handleChange}
placeholder="Pickup city"
/>
{errors.pickupCity && <span className="error-text">{errors.pickupCity}</span>}
</div>

<div className="form-group state-group">
<label htmlFor="pickupState">State</label>
<select
id="pickupState"
name="pickupState"
value={formData.pickupState}
onChange={handleChange}
>
{states.map((state) => (
<option key={state} value={state}>
{state === "" ? "Select" : state}
</option>
))}
</select>
</div>

<div className="form-group zip-group">
<label htmlFor="pickupZip">Pickup Zip</label>
<input
type="text"
id="pickupZip"
name="pickupZip"
value={formData.pickupZip}
onChange={handleChange}
placeholder="Zip"
/>
{errors.pickupZip && <span className="error-text">{errors.pickupZip}</span>}
</div>

<div className="form-group date-group">
<label htmlFor="pickupDate">Pickup Date</label>
<input
type="date"
id="pickupDate"
name="pickupDate"
value={formData.pickupDate}
onChange={handleChange}
/>
</div>

<div className="form-group time-group">
<label htmlFor="pickupTime">Pickup Time</label>
<select
id="pickupTime"
name="pickupTime"
value={formData.pickupTime}
onChange={handleChange}
>
<option value="">Select time</option>
{timeOptions.map((time) => (
<option key={time} value={time}>
{time}
</option>
))}
</select>
</div>
</div>

<div className="rider-options">
<label className="options-title">Rider Needs</label>

<div className="checkbox-row">
<label className="checkbox-label">
<input
type="checkbox"
name="wheelchair"
checked={formData.wheelchair}
onChange={handleChange}
/>
Wheelchair
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="needsAssistance"
checked={formData.needsAssistance}
onChange={handleChange}
/>
Needs Assistance
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="hasAide"
checked={formData.hasAide}
onChange={handleChange}
/>
Has An Aide
</label>
</div>
</div>
</div>

<div className="form-section">
<h2>Destination Information</h2>

<div className="form-row">
<div className="form-group full-width">
<label htmlFor="destinationAddress">Destination Address</label>
<input
type="text"
id="destinationAddress"
name="destinationAddress"
value={formData.destinationAddress}
onChange={handleChange}
placeholder="Enter destination address"
/>
</div>
</div>

<div className="form-row">
<div className="form-group">
<label htmlFor="destinationCity">Destination City</label>
<input
type="text"
id="destinationCity"
name="destinationCity"
value={formData.destinationCity}
onChange={handleChange}
placeholder="Destination city"
/>
{errors.destinationCity && <span className="error-text">{errors.destinationCity}</span>}
</div>

<div className="form-group state-group">
<label htmlFor="destinationState">State</label>
<select
id="destinationState"
name="destinationState"
value={formData.destinationState}
onChange={handleChange}
>
{states.map((state) => (
<option key={state} value={state}>
{state === "" ? "Select" : state}
</option>
))}
</select>
</div>

<div className="form-group zip-group">
<label htmlFor="destinationZip">Destination Zip</label>
<input
type="text"
id="destinationZip"
name="destinationZip"
value={formData.destinationZip}
onChange={handleChange}
placeholder="Zip"
/>
{errors.destinationZip && <span className="error-text">{errors.destinationZip}</span>}
</div>
</div>
</div>

<div className="form-section">
<h2>Payment Method</h2>

<div className="form-group">
<label htmlFor="paymentMethod">Choose Payment Method</label>
<select
id="paymentMethod"
name="paymentMethod"
value={formData.paymentMethod}
onChange={handleChange}
>
<option value="">No Payment Selected</option>
<option value="PayPal">PayPal</option>
<option value="Venmo">Venmo</option>
</select>
</div>

<p className="subtitle">Payment information is not stored in the system.</p>
</div>

<button type="submit" className="submit-btn">Submit Request</button>
</form>
)}

{currentView === "myRides" && currentUser?.role !== "admin" && (
<div className="form-section">
<h2>My Rides</h2>

{myRides.length === 0 ? (
<p>No rides found.</p>
) : (
myRides.map((ride) => (
<div key={ride.id} className="form-section">
<p><strong>Ride ID:</strong> {ride.id}</p>
<p><strong>Pickup:</strong> {ride.pickupAddress}, {ride.pickupCity}, {ride.pickupState} {ride.pickupZip}</p>
<p><strong>Destination:</strong> {ride.destinationAddress}, {ride.destinationCity}, {ride.destinationState} {ride.destinationZip}</p>
<p><strong>Date:</strong> {ride.pickupDate}</p>
<p><strong>Time:</strong> {ride.pickupTime}</p>
<p><strong>Status:</strong> {ride.status}</p>
<p><strong>Payment Method:</strong> {ride.paymentMethod || "Not selected"}</p>

{ride.status === "pending" || ride.status === "confirmed" ? (
<button
type="button"
className="submit-btn"
onClick={() => handleCancelRide(ride.id)}
>
Cancel Ride
</button>
) : null}
</div>
))
)}
</div>
)}

{currentView === "notifications" && currentUser?.role !== "admin" && (
<div className="form-section">
<h2>Notifications</h2>

{notifications.length === 0 ? (
<p>No notifications found.</p>
) : (
notifications.map((notification) => (
<div key={notification.id} className="form-section">
<p><strong>Message:</strong> {notification.message}</p>
<p><strong>Date:</strong> {notification.createdAt}</p>
<p><strong>Status:</strong> {notification.isRead === 1 ? "Read" : "Unread"}</p>

{notification.isRead === 0 && (
<button
type="button"
className="submit-btn"
onClick={() => handleMarkNotificationRead(notification.id)}
>
Mark As Read
</button>
)}
</div>
))
)}
</div>
)}

{currentView === "admin" && currentUser?.role === "admin" && (
<div className="form-section">
<h2>Admin Ride Dashboard</h2>

{adminRides.length === 0 ? (
<p>No rides found.</p>
) : (
adminRides.map((ride) => (
<div key={ride.id} className="form-section">
<p><strong>Ride ID:</strong> {ride.id}</p>
<p><strong>User:</strong> {ride.username}</p>
<p><strong>Rider:</strong> {ride.firstName} {ride.lastName}</p>
<p><strong>Phone:</strong> {ride.phoneNumber}</p>
<p><strong>Pickup:</strong> {ride.pickupAddress}, {ride.pickupCity}, {ride.pickupState} {ride.pickupZip}</p>
<p><strong>Destination:</strong> {ride.destinationAddress}, {ride.destinationCity}, {ride.destinationState} {ride.destinationZip}</p>
<p><strong>Date:</strong> {ride.pickupDate}</p>
<p><strong>Time:</strong> {ride.pickupTime}</p>
<p><strong>Status:</strong> {ride.status}</p>

<div className="bottom-buttons">
<button
type="button"
className="submit-btn"
onClick={() => handleAdminStatusUpdate(ride.id, "confirmed")}
>
Approve
</button>

<button
type="button"
className="submit-btn"
onClick={() => handleAdminStatusUpdate(ride.id, "denied")}
>
Deny
</button>

<button
type="button"
className="submit-btn"
onClick={() => handleAdminStatusUpdate(ride.id, "in_progress")}
>
En Route
</button>

<button
type="button"
className="submit-btn"
onClick={() => handleAdminStatusUpdate(ride.id, "completed")}
>
Complete
</button>
</div>
</div>
)) )} </div> )}

{message && <p className="subtitle">{message}</p>}
</div>
</div>
); }

export default App;