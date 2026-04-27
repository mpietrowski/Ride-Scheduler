// Shows the notifications page - moved from App.jsx

import Notifications from "../components/Notifications";

function NotificationsPage({
notifications,
handleMarkNotificationRead
}) {

return (
<Notifications
notifications={notifications}
handleMarkNotificationRead={handleMarkNotificationRead}
/>
);
}

export default NotificationsPage;