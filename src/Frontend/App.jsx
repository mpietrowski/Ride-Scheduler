import { useState, useEffect } from "react";
import "./App.css";

function App() {

// Stores login data - Project 3 Addition
const [loginData, setLoginData] = useState({
username: "",
password: ""
});

// Stores register data - Project 3 Addition
const [registerData, setRegisterData] = useState({
username: "",
password: ""
});

// Tracks if the user is logged in - Project 3 Addition
const [isLoggedIn, setIsLoggedIn] = useState(false);

// Shows login or register screen - Project 3 Addition
const [showRegister, setShowRegister] = useState(false);

// Shows change password screen - Project 3 Addition
const [showChangePassword, setShowChangePassword] = useState(false);

// Stores Password change data - Project 3 Addition
const [passwordData, setPasswordData] = useState({
currentPassword: "",
newPassword: ""
});

// Stores the ride form data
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
destinationZip: ""
});

// Stores validation errors for the form
const [errors, setErrors] = useState({
firstName: "",
lastName: "",
phoneNumber: "",
pickupCity: "",
pickupZip: "",
destinationCity: "",
destinationZip: ""
});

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
"5:00 PM" ];

// These are the states we travel to
const states = [
"", "IL", "MO", "IN", "KY" ];

// Checks local storage when the app loads - Project 3 Addition
useEffect(() => {
const savedToken = localStorage.getItem("token");

if (savedToken) {
setIsLoggedIn(true);
}
}, []);

// Handles any login changes - Project 3 Addition
function handleLoginChange(event) {
const { name, value } = event.target;

setLoginData({
...loginData,
[name]: value
});
}

// Handles the register changes - Project 3 Addition
function handleRegisterChange(event) {
const { name, value } = event.target;

setRegisterData({
...registerData,
[name]: value
});
}

// Handles the password change  - Project 3 Addition
function handlePasswordChange(event) {
const { name, value } = event.target;

setPasswordData({
...passwordData,
[name]: value
});
}

// Creates a new account - Project 3 Addition
function handleRegisterSubmit() {
fetch("http://localhost:3000/register", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(registerData)
})
.then((response) => response.json())
.then((data) => {
if (data.message === "User created successfully") {
alert("User created Successfully");

setRegisterData({
username: "",
password: ""
});

setShowRegister(false);
} else {
alert(data.message);
}
})
.catch((error) => {
console.error("Error creating user:", error);
alert("Something went wrong while creating the user");
});}

// Logs the user in - Project 3 Addition
function handleLoginSubmit() {
fetch("http://localhost:3000/login", {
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
setIsLoggedIn(true);

setLoginData({
username: "",
password: ""
});
} else {
alert(data.message);
}
})
.catch((error) => {
console.error("Error logging in:", error);
alert("Something went wrong while logging in");
});
}

// Changes the user password - Project 3 Addition
function handleChangePasswordSubmit() {
const token = localStorage.getItem("token");

fetch("http://localhost:3000/change-password", {
method: "PUT",
headers: {
"Content-Type": "application/json",
"Authorization": `Bearer ${token}`
},
body: JSON.stringify(passwordData)
})
.then((response) => response.json())
.then((data) => {
if (data.message === "Password updated successfully") {
alert("Password updated successfully");

setPasswordData({
currentPassword: "",
newPassword: ""
});

setShowChangePassword(false);
} else {
alert(data.message);
}
})
.catch((error) => {
console.error("Error updating password:", error);
alert("Something went wrong while updating your password");
});
}

// Logs the user out - Project 3 Addition
function handleLogout() {
localStorage.removeItem("token");
setIsLoggedIn(false);
}

// Formats the phone number while typing
function formatPhoneNumber(value) {
const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

// Just cleaning the phone number up as they type
if (digitsOnly.length <= 3) {
return digitsOnly; }

if (digitsOnly.length <= 6) {
return `${digitsOnly.slice(0, 3)}-${digitsOnly.slice(3)}`; }

return `${digitsOnly.slice(0, 3)}-${digitsOnly.slice(3, 6)}-${digitsOnly.slice(6, 10)}`; }

// Handles all form input changes
function handleChange(event) {
const { name, value, type, checked } = event.target;

// Checkboxes
if (type === "checkbox") {
setFormData({
...formData,
[name]: checked });
return; }

let newValue = value;
let errorMessage = "";

// Makes sure user inputs letters only
if (name === "firstName" || name === "lastName" || name === "pickupCity" || name === "destinationCity") {
if (/[^a-zA-Z\s]/.test(value)) {
errorMessage = "Letters only";
}
newValue = value.replace(/[^a-zA-Z\s]/g, "");
}

// Makes sure user inputs numbers only
if (name === "pickupZip" || name === "destinationZip") {
if (/[^0-9]/.test(value)) {
errorMessage = "Numbers only"; }
newValue = value.replace(/\D/g, "").slice(0, 5); }

// Keeps the phone number numbers and then formats it
if (name === "phoneNumber") {
if (/[^0-9\s\-()]/.test(value)) {
errorMessage = "Numbers only"; }
newValue = formatPhoneNumber(value);

// Makes sure user inputs numbers only
const digitsOnly = value.replace(/\D/g, "");
if (digitsOnly.length > 0 && digitsOnly.length < 10) {
errorMessage = "Enter a 10 digit phone number"; }
if (digitsOnly.length === 10) {
errorMessage = ""; } }

// Updates form data state
setFormData({
...formData,
[name]: newValue });

// Updates error state
setErrors({
...errors,
[name]: errorMessage }); }

// Handles form submission
function handleSubmit(event) {
event.preventDefault();

// Makes sure the phone number is complete before submit
const digitsOnlyPhone = formData.phoneNumber.replace(/\D/g, "");
const newErrors = {
...errors };

if (digitsOnlyPhone.length !== 10) {
newErrors.phoneNumber = "Enter a 10 digit phone number"; }
setErrors(newErrors);

// Checks if there are any errors before submitting
const hasErrors = Object.values(newErrors).some((error) => error !== "");
if (hasErrors) { alert("Please fix the errors before submitting");
return; }

// Sends the form data to the backend now
fetch("http://localhost:3000/rides", {
method: "POST",
headers: {
"Content-Type": "application/json" },
body: JSON.stringify(formData) })

.then((response) => response.json()) // Fix - Project 3 Addition
.then((data) => {
console.log("Ride request saved:", data);
alert("Ride request submitted successfully");

// Clears the form after successful submit
setFormData({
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
destinationZip: "" });

// Clears any error messages
setErrors({
firstName: "",
lastName: "",
phoneNumber: "",
pickupCity: "",
pickupZip: "",
destinationCity: "",
destinationZip: "" }); })

.catch((error) => {
console.error("Error saving ride request:", error);
alert("Something went wrong while submitting the ride request"); }); }

// Shows login screen first - Project 3 Addition
if (!isLoggedIn) {
return (
<div className="page">
<div className="form-card">
<h1>Ride Scheduler Login</h1>
<p className="subtitle">Please log in to continue.</p>

{showRegister ? (
<>
<div className="form-section">
<h2>Create Account</h2>

<div className="form-group">
<label htmlFor="registerUsername">Username</label>
<input
type="text"
id="registerUsername"
name="username"
value={registerData.username}
onChange={handleRegisterChange}
placeholder="Create username" />
</div>

<div className="form-group">
<label htmlFor="registerPassword">Password</label>
<input
type="password"
id="registerPassword"
name="password"
value={registerData.password}
onChange={handleRegisterChange}
placeholder="Create password" />
</div>

{/* Keeps register buttons together - Project 3 Addition */}
<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleRegisterSubmit} >
Register
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowRegister(false)} >
Back To Login
</button>
</div>
</div>
</>
) : (
<>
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
placeholder="Enter username" />
</div>

<div className="form-group">
<label htmlFor="loginPassword">Password</label>
<input
type="password"
id="loginPassword"
name="password"
value={loginData.password}
onChange={handleLoginChange}
placeholder="Enter password" />
</div>

{/* Centers Login Button - Project 3 Addition */}
<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleLoginSubmit} >
Login
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowRegister(true)} >
Create Account
</button>
</div>
</div>
</>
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
placeholder="Enter current password" />
</div>

<div className="form-group">
<label htmlFor="newPassword">New Password</label>
<input
type="password"
id="newPassword"
name="newPassword"
value={passwordData.newPassword}
onChange={handlePasswordChange}
placeholder="Enter new password" />
</div>

{/* Centers Password button - Project 3 Addition */}
<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleChangePasswordSubmit} >
Update Password
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowChangePassword(false)} >
Back
</button>
</div>
</div>
</div>
</div>
);
}

return (
<div className="page">
<div className="form-card">
<h1>Ride Request Form</h1>
<p className="subtitle">Please fill out the information below to request a ride.</p>

<form className="ride-form" onSubmit={handleSubmit}>
<div className="form-section">
<h2>Rider Information</h2>

<div className="form-row passenger-row">
<div className="form-group">
<label htmlFor="firstName">First Name</label>
<input
type="text"
id="firstName"
name="firstName"
value={formData.firstName}
onChange={handleChange}
placeholder="First name"
/> {errors.firstName && <span className="error-text">{errors.firstName}</span>}
</div>

<div className="form-group">
<label htmlFor="lastName">Last Name</label>
<input
type="text"
id="lastName"
name="lastName"
value={formData.lastName}
onChange={handleChange}
placeholder="Last name" />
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
placeholder="123-456-7890" />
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
placeholder="Enter pickup address" />
</div> </div>

<div className="form-row pickup-details-row">
<div className="form-group">
<label htmlFor="pickupCity">Pickup City</label>
<input
type="text"
id="pickupCity"
name="pickupCity"
value={formData.pickupCity}
onChange={handleChange}
placeholder="Pickup city" />
{errors.pickupCity && <span className="error-text">{errors.pickupCity}</span>} </div>

<div className="form-group state-group">
<label htmlFor="pickupState">State</label>
<select
id="pickupState"
name="pickupState"
value={formData.pickupState}
onChange={handleChange} >

{states.map((state) => (
<option key={state} value={state}>
{state === "" ? "Select" : state}
</option> ))}
</select> </div>

<div className="form-group zip-group">
<label htmlFor="pickupZip">Pickup Zip</label>
<input
type="text"
id="pickupZip"
name="pickupZip"
value={formData.pickupZip}
onChange={handleChange}
placeholder="Zip" />
{errors.pickupZip && <span className="error-text">{errors.pickupZip}</span>} </div>

<div className="form-group date-group">
<label htmlFor="pickupDate">Pickup Date</label>
<input
type="date"
id="pickupDate"
name="pickupDate"
value={formData.pickupDate}
onChange={handleChange} /> </div>

<div className="form-group time-group">
<label htmlFor="pickupTime">Pickup Time</label>
<select
id="pickupTime"
name="pickupTime"
value={formData.pickupTime}
onChange={handleChange} >
<option value="">Select time</option>
{timeOptions.map((time) => (
<option key={time} value={time}>{time}</option>
))}
</select> </div> </div>

<div className="rider-options">
<label className="options-title">Rider Needs</label>

<div className="checkbox-row">
<label className="checkbox-label">
<input
type="checkbox"
name="wheelchair"
checked={formData.wheelchair}
onChange={handleChange} />
Wheelchair
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="needsAssistance"
checked={formData.needsAssistance}
onChange={handleChange} />
Needs Assistance
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="hasAide"
checked={formData.hasAide}
onChange={handleChange} />
Has An Aide
</label> </div> </div>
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
placeholder="Enter destination address" />
</div> </div>

<div className="form-row">
<div className="form-group">
<label htmlFor="destinationCity">Destination City</label>
<input
type="text"
id="destinationCity"
name="destinationCity"
value={formData.destinationCity}
onChange={handleChange}
placeholder="Destination city" />
{errors.destinationCity && <span className="error-text">{errors.destinationCity}</span>} </div>

<div className="form-group state-group">
<label htmlFor="destinationState">State</label>
<select
id="destinationState"
name="destinationState"
value={formData.destinationState}
onChange={handleChange} >
{states.map((state) => (
<option key={state} value={state}>
{state === "" ? "Select" : state}
</option> ))}
</select> </div>

<div className="form-group zip-group">
<label htmlFor="destinationZip">Destination Zip</label>
<input
type="text"
id="destinationZip"
name="destinationZip"
value={formData.destinationZip}
onChange={handleChange}
placeholder="Zip" />
{errors.destinationZip && <span className="error-text">{errors.destinationZip}</span>}
</div> </div> </div>

<button type="submit" className="submit-btn">Submit Request</button>

{/* Puts buttons under submit button - Project 3 Addition */}
<div className="bottom-buttons">
<button
type="button"
className="submit-btn"
onClick={handleLogout} >
Logout
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowChangePassword(true)} >
Change Password
</button>
</div>
</form>
</div> </div> ); }

export default App;