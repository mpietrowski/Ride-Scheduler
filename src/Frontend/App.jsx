import { useEffect, useState } from "react";
import "./App.css";

import LoginPage from "./pages/LoginPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import Navigation from "./components/Navigation";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import RequestRidePage from "./pages/RequestRidePage";
import MyRidesPage from "./pages/MyRidesPage";
import NotificationsPage from "./pages/NotificationsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

import {
loginUser,
registerUser,
resetPassword,
getCurrentUser,
updatePassword,
updateProfile,
getMyRides,
createRide,
cancelRide,
getNotifications,
markNotificationRead,
getAdminRides,
updateAdminRideStatus
} from "./services/api";

function App() {

// Tracks login form data - Project 3 Addition
const [loginData, setLoginData] = useState({
username: "",
password: ""
});

// Checks login fields before sending them to the server - Project 4
const [loginErrors, setLoginErrors] = useState({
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
notes: ""
});

// Checks register fields before sending them to the server - Project 4
const [registerErrors, setRegisterErrors] = useState({
username: "",
password: "",
firstName: "",
lastName: "",
phoneNumber: ""
});

// Tracks forgot password - Project 3 Fix
const [forgotPasswordData, setForgotPasswordData] = useState({
username: "",
newPassword: ""
});

// Checks forgot password fields before sending them to the server - Project 4
const [forgotPasswordErrors, setForgotPasswordErrors] = useState({
username: "",
newPassword: ""
});

// Tracks password change - Project 3 Addition
const [passwordData, setPasswordData] = useState({
currentPassword: "",
newPassword: ""
});

// Tracks logged status - Project 3 Addition
const [isLoggedIn, setIsLoggedIn] = useState(false);

// Tracks current user who is logged in - Project 3 Fix
const [currentUser, setCurrentUser] = useState(null);

// Tracks page after login - Project 3 Fix
const [currentView, setCurrentView] = useState("dashboard");


// Clears messages when switching pages - Project 4
useEffect(() => {
setMessage("");
setMessageType("");
}, [currentView]);

// Clears messages when switching pages - Project 4
useEffect(() => {
setMessage("");
setMessageType("");
}, [currentView]);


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
notes: ""
});

// Checks profile fields before saving them - Project 4
const [profileErrors, setProfileErrors] = useState({
firstName: "",
lastName: "",
phoneNumber: ""
});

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

// Stores ride form validation errors - Project 4
const [errors, setErrors] = useState({
firstName: "",
lastName: "",
phoneNumber: "",
pickupAddress: "",
pickupCity: "",
pickupState: "",
pickupZip: "",
pickupDate: "",
pickupTime: "",
destinationAddress: "",
destinationCity: "",
destinationState: "",
destinationZip: "",
paymentMethod: ""
});

// Tracks the riders rides - Project 3 Fix
const [myRides, setMyRides] = useState([]);

// Tracks rider notifications - Project 3 Fix
const [notifications, setNotifications] = useState([]);

// Tracks admin rides - Project 3 Fix
const [adminRides, setAdminRides] = useState([]);

// Tracks the admin status - Project 3 Fix
const [adminStatusFilter, setAdminStatusFilter] = useState("");

// Tracks page feedback messages for the user - Project 4
const [message, setMessage] = useState("");

// Tracks if the message is good or bad - Project 4
const [messageType, setMessageType] = useState("");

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

// Loads the user and dashboard data - moved API call to api.js
async function loadUserData() {
try {
const data = await getCurrentUser();

setCurrentUser(data);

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

setFormData((previousFormData) => ({
...previousFormData,
firstName: data.firstName || "",
lastName: data.lastName || "",
phoneNumber: data.phoneNumber || "",
wheelchair: Boolean(data.wheelchair),
needsAssistance: Boolean(data.needsAssistance),
hasAide: Boolean(data.hasAide)
}));

setIsLoggedIn(true);
setCurrentView("dashboard");

loadMyRides();
loadNotifications();

if (data.role === "admin") {
loadAdminRides(adminStatusFilter);
}
} catch (error) {
console.error("Error loading user data:", error);
localStorage.removeItem("token");
setIsLoggedIn(false);
setCurrentUser(null);
}
}

// Loads rides for the rider dashboard - moved API call to api.js
async function loadMyRides() {
try {
const data = await getMyRides();
setMyRides(Array.isArray(data) ? data : []);
} catch (error) {
console.error("Error loading rides:", error);
}
}

// Loads notifications for the rider - moved API call to api.js
async function loadNotifications() {
try {
const data = await getNotifications();
setNotifications(Array.isArray(data) ? data : []);
} catch (error) {
console.error("Error loading notifications:", error);
}
}

// Loads rides for the admin dashboard - moved API call to api.js
async function loadAdminRides(status = "") {
try {
const data = await getAdminRides(status);
setAdminRides(Array.isArray(data) ? data : []);
} catch (error) {
console.error("Error loading the admin rides:", error);
}
}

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
const { name, value, type, checked } = event.target;

setRegisterData({
...registerData,
[name]: type === "checkbox" ? checked : value
});
}

// Handles any of the forgot password changes - Project 3 Fix
function handleForgotPasswordChange(event) {
const { name, value } = event.target;

setForgotPasswordData({
...forgotPasswordData,
[name]: value
});
}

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

if (name === "firstName" || name === "lastName") {
newValue = value.replace(/[^a-zA-Z\s]/g, "");
}

if (name === "phoneNumber") {
newValue = formatPhoneNumber(value);
}

setProfileData({
...profileData,
[name]: newValue
});
}

// Creates a new account and checks required fields first - Project 4
async function handleRegisterSubmit() {
setMessage("");
setMessageType("");

const digitsOnlyPhone = registerData.phoneNumber.replace(/\D/g, "");

const newRegisterErrors = {
username: "",
password: "",
firstName: "",
lastName: "",
phoneNumber: ""
};

if (!registerData.username.trim()) {
newRegisterErrors.username = "Username is required";
}

if (!registerData.password.trim()) {
newRegisterErrors.password = "Password is required";
}

if (!registerData.firstName.trim()) {
newRegisterErrors.firstName = "First name is required";
}

if (!registerData.lastName.trim()) {
newRegisterErrors.lastName = "Last name is required";
}

if (!registerData.phoneNumber.trim()) {
newRegisterErrors.phoneNumber = "Phone number is required";
} else if (digitsOnlyPhone.length !== 10) {
newRegisterErrors.phoneNumber = "Enter a 10 digit phone number";
}

setRegisterErrors(newRegisterErrors);

const hasErrors = Object.values(newRegisterErrors).some((error) => error !== "");
if (hasErrors) {
setMessage("Please fix the registration errors before submitting");
setMessageType("error");
return;
}

try {
const data = await registerUser(registerData);

if (data.message && data.message.toLowerCase().includes("success")) {
setMessage("User created successfully ✔");
setMessageType("success");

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

setRegisterErrors({
username: "",
password: "",
firstName: "",
lastName: "",
phoneNumber: ""
});

setShowRegister(false);
} else {
setMessage(data.message || "Something went wrong while creating the user");
setMessageType("error");
}
} catch (error) {
console.error("Error creating user:", error);
setMessage("Something went wrong while creating the user");
setMessageType("error");
}
}

// Logs the user in and checks required fields first - Project 4
async function handleLoginSubmit() {
setMessage("");
setMessageType("");

const newLoginErrors = {
username: "",
password: ""
};

if (!loginData.username.trim()) {
newLoginErrors.username = "Username is required";
}

if (!loginData.password.trim()) {
newLoginErrors.password = "Password is required";
}

setLoginErrors(newLoginErrors);

const hasErrors = Object.values(newLoginErrors).some((error) => error !== "");
if (hasErrors) {
setMessage("Please enter your username and password");
setMessageType("error");
return;
}

try {
const data = await loginUser(loginData);

if (data.token) {
setMessage("Login successful ✔");
setMessageType("success");

localStorage.setItem("token", data.token);

setLoginData({
username: "",
password: ""
});

setLoginErrors({
username: "",
password: ""
});

setIsLoggedIn(true);
loadUserData();
} else {
setMessage(data.message || "Login failed");
setMessageType("error");
}
} catch (error) {
console.error("Error logging in:", error);
setMessage("Something went wrong while logging in");
setMessageType("error");
}
}

// Resets password and checks required fields first - Project 4
async function handleForgotPasswordSubmit() {
setMessage("");
setMessageType("");

const newForgotPasswordErrors = {
username: "",
newPassword: ""
};

if (!forgotPasswordData.username.trim()) {
newForgotPasswordErrors.username = "Username is required";
}

if (!forgotPasswordData.newPassword.trim()) {
newForgotPasswordErrors.newPassword = "New password is required";
}

setForgotPasswordErrors(newForgotPasswordErrors);

const hasErrors = Object.values(newForgotPasswordErrors).some((error) => error !== "");
if (hasErrors) {
setMessage("Please enter your username and new password");
setMessageType("error");
return;
}

try {
const data = await resetPassword(forgotPasswordData);

if (data.message && data.message.toLowerCase().includes("success")) {
setMessage("Password reset successfully ✔");
setMessageType("success");

setForgotPasswordData({
username: "",
newPassword: ""
});

setForgotPasswordErrors({
username: "",
newPassword: ""
});

setShowForgotPassword(false);
} else {
setMessage(data.message || "Password reset failed");
setMessageType("error");
}
} catch (error) {
console.error("Error resetting password:", error);
setMessage("Something went wrong while resetting the password");
setMessageType("error");
}
}

// Changes the user password - moved API call to api.js
async function handleChangePasswordSubmit() {
try {
const data = await updatePassword(passwordData);

if (data.message === "Password updated successfully") {
alert("Password successfully updated ");

setPasswordData({
currentPassword: "",
newPassword: ""
});

setShowChangePassword(false);
} else {
alert(data.message);
}
} catch (error) {
console.error("Error updating password:", error);
alert("Something went wrong while updating your password");
}
}

// Saves profile and checks required fields first - Project 4
async function handleProfileSubmit() {
const digitsOnlyPhone = profileData.phoneNumber.replace(/\D/g, "");

const newProfileErrors = {
firstName: "",
lastName: "",
phoneNumber: ""
};

if (!profileData.firstName.trim()) {
newProfileErrors.firstName = "First name is required";
}

if (!profileData.lastName.trim()) {
newProfileErrors.lastName = "Last name is required";
}

if (!profileData.phoneNumber.trim()) {
newProfileErrors.phoneNumber = "Phone number is required";
} else if (digitsOnlyPhone.length !== 10) {
newProfileErrors.phoneNumber = "Enter a 10 digit phone number";
}

setProfileErrors(newProfileErrors);

const hasErrors = Object.values(newProfileErrors).some((error) => error !== "");
if (hasErrors) {
alert("Please fix the account errors before saving");
return;
}

try {
const data = await updateProfile(profileData);

if (data.message === "Profile was updated successfully") {
alert("Profile updated successfully");

setProfileErrors({
firstName: "",
lastName: "",
phoneNumber: ""
});

loadUserData();
} else {
alert(data.message);
}
} catch (error) {
console.error("Error updating profile:", error);
alert("Something went wrong while updating the profile");
}
}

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
setMessage("");
setMessageType("");
}

// Formats the phone number while typing
function formatPhoneNumber(value) {
const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

if (digitsOnly.length <= 3) {
return digitsOnly;
}

if (digitsOnly.length <= 6) {
return `${digitsOnly.slice(0, 3)}-${digitsOnly.slice(3)}`;
}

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
return;
}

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
errorMessage = "";
}
}

setFormData({
...formData,
[name]: newValue
});

setErrors({
...errors,
[name]: errorMessage
});
}

// Handles ride form submission and checks required fields first - Project 4
async function handleSubmit(event) {
event.preventDefault();

const digitsOnlyPhone = formData.phoneNumber.replace(/\D/g, "");

const newErrors = {
firstName: "",
lastName: "",
phoneNumber: "",
pickupAddress: "",
pickupCity: "",
pickupState: "",
pickupZip: "",
pickupDate: "",
pickupTime: "",
destinationAddress: "",
destinationCity: "",
destinationState: "",
destinationZip: "",
paymentMethod: ""
};

if (!formData.firstName.trim()) {
newErrors.firstName = "First name is required";
}

if (!formData.lastName.trim()) {
newErrors.lastName = "Last name is required";
}

if (!formData.phoneNumber.trim()) {
newErrors.phoneNumber = "Phone number is required";
} else if (digitsOnlyPhone.length !== 10) {
newErrors.phoneNumber = "Enter a 10 digit phone number";
}

if (!formData.pickupAddress.trim()) {
newErrors.pickupAddress = "Pickup address is required";
}

if (!formData.pickupCity.trim()) {
newErrors.pickupCity = "Pickup city is required";
}

if (!formData.pickupState) {
newErrors.pickupState = "Pickup state is required";
}

if (!formData.pickupZip.trim()) {
newErrors.pickupZip = "Pickup zip is required";
}

if (!formData.pickupDate) {
newErrors.pickupDate = "Pickup date is required";
}

if (!formData.pickupTime) {
newErrors.pickupTime = "Pickup time is required";
}

if (!formData.destinationAddress.trim()) {
newErrors.destinationAddress = "Destination address is required";
}

if (!formData.destinationCity.trim()) {
newErrors.destinationCity = "Destination city is required";
}

if (!formData.destinationState) {
newErrors.destinationState = "Destination state is required";
}

if (!formData.destinationZip.trim()) {
newErrors.destinationZip = "Destination zip is required";
}

setErrors(newErrors);

const hasErrors = Object.values(newErrors).some((error) => error !== "");
if (hasErrors) {
setMessage("Please fix the ride request errors before submitting");
setMessageType("error");
return;
}

try {
const data = await createRide(formData);

if (data.rideId) {
setMessage("Ride submitted successfully ✔");
setMessageType("success");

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
pickupAddress: "",
pickupCity: "",
pickupState: "",
pickupZip: "",
pickupDate: "",
pickupTime: "",
destinationAddress: "",
destinationCity: "",
destinationState: "",
destinationZip: "",
paymentMethod: ""
});

loadMyRides();
loadNotifications();
setCurrentView("myRides");
} else {
alert(data.message);
}
} catch (error) {
console.error("Error saving the ride request:", error);
setMessage("Something went wrong while submitting the ride request");
setMessageType("error");
}
}

// Cancels a ride for the rider - moved API call to api.js
async function handleCancelRide(rideId) {
try {
const data = await cancelRide(rideId);
alert(data.message);
loadMyRides();
loadNotifications();
} catch (error) {
console.error("Error cancelling ride:", error);
alert("Something went wrong while cancelling the ride");
}
}

// Updates ride status from admin dashboard - moved API call to api.js
async function handleAdminStatusUpdate(rideId, status) {
let approvalNotes = "";
let deniedReason = "";

if (status === "confirmed") {
approvalNotes = "Ride approved";
}

if (status === "denied") {
deniedReason = "Ride denied";
}

try {
const data = await updateAdminRideStatus(rideId, status, approvalNotes, deniedReason);
alert(data.message);
loadAdminRides(adminStatusFilter);
} catch (error) {
console.error("Error updating ride status:", error);
alert("Something went wrong while updating the ride status");
}
}

// Marks a notification as read - moved API call to api.js
async function handleMarkNotificationRead(notificationId) {
try {
await markNotificationRead(notificationId);
loadNotifications();
} catch (error) {
console.error("Error updating notification:", error);
}
}

// Shows login screen first - moved login JSX to LoginPage
if (!isLoggedIn) {
return (
<LoginPage
loginData={loginData}
handleLoginChange={handleLoginChange}
handleLoginSubmit={handleLoginSubmit}
loginErrors={loginErrors}
showRegister={showRegister}
setShowRegister={setShowRegister}
registerData={registerData}
handleRegisterChange={handleRegisterChange}
handleRegisterSubmit={handleRegisterSubmit}
registerErrors={registerErrors}
showForgotPassword={showForgotPassword}
setShowForgotPassword={setShowForgotPassword}
forgotPasswordData={forgotPasswordData}
handleForgotPasswordChange={handleForgotPasswordChange}
handleForgotPasswordSubmit={handleForgotPasswordSubmit}
forgotPasswordErrors={forgotPasswordErrors}
message={message}
messageType={messageType}
/>
);
}

// Shows change password screen - moved JSX to ChangePasswordPage
if (showChangePassword) {
return (
<ChangePasswordPage
passwordData={passwordData}
handlePasswordChange={handlePasswordChange}
handleChangePasswordSubmit={handleChangePasswordSubmit}
setShowChangePassword={setShowChangePassword}
/>
);
}

// Shows the dashboard after login - moved sections into pages and components
return (
<div className="page">
<div className="form-card">
<h1>Smart Ride Scheduler</h1>
<p className="subtitle">
Welcome {currentUser?.firstName ? currentUser.firstName : currentUser?.username}
</p>

<Navigation
currentUser={currentUser}
setCurrentView={setCurrentView}
loadMyRides={loadMyRides}
loadNotifications={loadNotifications}
loadAdminRides={loadAdminRides}
adminStatusFilter={adminStatusFilter}
setShowChangePassword={setShowChangePassword}
handleLogout={handleLogout}
/>

{currentView === "dashboard" && (
<DashboardPage
currentUser={currentUser}
myRides={myRides}
notifications={notifications}
adminRides={adminRides}
adminStatusFilter={adminStatusFilter}
setAdminStatusFilter={setAdminStatusFilter}
/>
)}

{currentView === "profile" && currentUser?.role !== "admin" && (
<ProfilePage
profileData={profileData}
profileErrors={profileErrors}
handleProfileChange={handleProfileChange}
handleProfileSubmit={handleProfileSubmit}
/>
)}

{currentView === "requestRide" && currentUser?.role !== "admin" && (
<RequestRidePage
formData={formData}
errors={errors}
handleChange={handleChange}
handleSubmit={handleSubmit}
timeOptions={timeOptions}
states={states}
/>
)}

{currentView === "myRides" && currentUser?.role !== "admin" && (
<MyRidesPage
myRides={myRides}
handleCancelRide={handleCancelRide}
/>
)}

{currentView === "notifications" && currentUser?.role !== "admin" && (
<NotificationsPage
notifications={notifications}
handleMarkNotificationRead={handleMarkNotificationRead}
/>
)}

{currentView === "admin" && currentUser?.role === "admin" && (
<AdminDashboardPage
adminRides={adminRides}
handleAdminStatusUpdate={handleAdminStatusUpdate}
/>
)}

{/* Shows success or error messages on the page - Project 4 */}
{message && (
<div className={`message-box ${messageType === "success" ? "success-message" : "error-message"}`}>
{message}
</div>
)}

</div>
</div>
);
}

export default App;