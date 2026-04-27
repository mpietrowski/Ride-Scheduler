// Shows the main dashboard after login - moved from App.jsx

function DashboardPage({
currentUser,
myRides,
notifications,
adminRides,
adminStatusFilter,
setAdminStatusFilter
}) {

return (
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
);
}

export default DashboardPage;