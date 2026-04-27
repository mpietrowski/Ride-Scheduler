// Handles the top navigation buttons after login - moved from App.jsx

function Navigation({
currentUser,
setCurrentView,
loadMyRides,
loadNotifications,
loadAdminRides,
adminStatusFilter,
setShowChangePassword,
handleLogout
}) {

return (
<div className="bottom-buttons">

<button
type="button"
className="submit-btn"
onClick={() => setCurrentView("dashboard")}
>
Dashboard
</button>

{currentUser?.role !== "admin" && (
<button
type="button"
className="submit-btn"
onClick={() => setCurrentView("requestRide")}
>
Request Ride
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
>
My Rides
</button>
)}

{currentUser?.role !== "admin" && (
<button
type="button"
className="submit-btn"
onClick={() => setCurrentView("profile")}
>
My Account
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
>
Admin Dashboard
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
>
Notifications
</button>
)}

<button
type="button"
className="submit-btn"
onClick={() => setShowChangePassword(true)}
>
Change Password
</button>

<button
type="button"
className="submit-btn"
onClick={handleLogout}
>
Logout
</button>

</div>
);
}

export default Navigation;