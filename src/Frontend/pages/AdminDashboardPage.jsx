// Shows the admin ride dashboard - moved from App.jsx

function AdminDashboardPage({
adminRides,
handleAdminStatusUpdate
}) {

return (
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
))
)}
</div>
);
}

export default AdminDashboardPage;