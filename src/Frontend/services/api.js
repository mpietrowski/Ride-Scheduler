// Keeps all API calls in one place instead of inside App.jsx - Project 3 Fix

const API_URL = "http://localhost:3000";

// Builds the headers for protected routes - moved from App.jsx
export function getAuthHeaders() {
const token = localStorage.getItem("token");

return {
"Content-Type": "application/json",
"Authorization": `Bearer ${token}`
};
}

// Logs the user in - moved from App.jsx
export async function loginUser(loginData) {
const response = await fetch(`${API_URL}/login`, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(loginData)
});

return response.json();
}

// Creates a new user - moved from App.jsx
export async function registerUser(registerData) {
const response = await fetch(`${API_URL}/register`, {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(registerData)
});

return response.json();
}

// Forgot password - moved from App.jsx
export async function resetPassword(forgotPasswordData) {
const response = await fetch(`${API_URL}/forgot-password`, {
method: "PUT",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify(forgotPasswordData)
});

return response.json();
}

// Loads the current user - moved from App.jsx
export async function getCurrentUser() {
const response = await fetch(`${API_URL}/me`, {
method: "GET",
headers: getAuthHeaders()
});

if (!response.ok) {
throw new Error("Unable to find user");
}

return response.json();
}

// Changes password - moved from App.jsx
export async function updatePassword(passwordData) {
const response = await fetch(`${API_URL}/change-password`, {
method: "PUT",
headers: getAuthHeaders(),
body: JSON.stringify(passwordData)
});

return response.json();
}

// Updates profile - moved from App.jsx
export async function updateProfile(profileData) {
const response = await fetch(`${API_URL}/profile`, {
method: "PUT",
headers: getAuthHeaders(),
body: JSON.stringify(profileData)
});

return response.json();
}

// Loads rider rides - moved from App.jsx
export async function getMyRides() {
const response = await fetch(`${API_URL}/my-rides`, {
method: "GET",
headers: getAuthHeaders()
});

return response.json();
}

// Creates a ride request - moved from App.jsx
export async function createRide(formData) {
const response = await fetch(`${API_URL}/rides`, {
method: "POST",
headers: getAuthHeaders(),
body: JSON.stringify(formData)
});

return response.json();
}

// Cancels a ride - moved from App.jsx
export async function cancelRide(rideId) {
const response = await fetch(`${API_URL}/rides/${rideId}/cancel`, {
method: "PUT",
headers: getAuthHeaders()
});

return response.json();
}

// Loads notifications - moved from App.jsx
export async function getNotifications() {
const response = await fetch(`${API_URL}/notifications`, {
method: "GET",
headers: getAuthHeaders()
});

return response.json();
}

// Marks notification as read - moved from App.jsx
export async function markNotificationRead(notificationId) {
const response = await fetch(`${API_URL}/notifications/${notificationId}/read`, {
method: "PUT",
headers: getAuthHeaders()
});

return response.json();
}

// Loads admin rides - moved from App.jsx
export async function getAdminRides(status = "") {
let url = `${API_URL}/admin/rides`;

if (status) {
url = `${API_URL}/admin/rides?status=${status}`;
}

const response = await fetch(url, {
method: "GET",
headers: getAuthHeaders()
});

return response.json();
}

// Updates ride status (admin) - moved from App.jsx
export async function updateAdminRideStatus(rideId, status, approvalNotes, deniedReason) {
const response = await fetch(`${API_URL}/admin/rides/${rideId}/status`, {
method: "PUT",
headers: getAuthHeaders(),
body: JSON.stringify({
status,
approvalNotes,
deniedReason
})
});

return response.json();
}