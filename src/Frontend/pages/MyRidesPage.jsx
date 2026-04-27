// Shows the my rides page - moved from App.jsx

import Rides from "../components/Rides";

function MyRidesPage({
myRides,
handleCancelRide
}) {

return (
<Rides
myRides={myRides}
handleCancelRide={handleCancelRide}
/>
);
}

export default MyRidesPage;