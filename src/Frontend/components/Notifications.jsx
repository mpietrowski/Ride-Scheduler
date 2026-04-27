// Displays rider notifications - moved from App.jsx

function Notifications({
notifications,
handleMarkNotificationRead
}) {

return (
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
);
}

export default Notifications;