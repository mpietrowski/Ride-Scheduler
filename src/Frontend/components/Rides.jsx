// Displays rider rides list - moved from App.jsx

function Rides({
myRides,
handleCancelRide
}) {

return (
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
);
}

export default Rides;