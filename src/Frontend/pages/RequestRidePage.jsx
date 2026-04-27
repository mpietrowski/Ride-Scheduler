// Handles the ride request form - moved from App.jsx
function RequestRidePage({
formData,
errors,
handleChange,
handleSubmit,
timeOptions,
states}) {

return (
<form className="ride-form" onSubmit={handleSubmit}>
<div className="form-section">
<h2>Rider Information</h2>

<div className="form-row">
<div className="form-group">
<label htmlFor="firstName">First Name</label>
<input
type="text"
id="firstName"
name="firstName"
value={formData.firstName}
onChange={handleChange}
placeholder="First name"
/>
{/* Shows first name error under field - Project 4 */}
{errors.firstName && <span className="error-text">{errors.firstName}</span>}
</div>

<div className="form-group">
<label htmlFor="lastName">Last Name</label>
<input
type="text"
id="lastName"
name="lastName"
value={formData.lastName}
onChange={handleChange}
placeholder="Last name"
/>
{/* Shows last name error under field - Project 4 */}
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
placeholder="123-456-7890"
/>
{/* Shows phone error under field - Project 4 */}
{errors.phoneNumber && <span className="error-text">{errors.phoneNumber}</span>}
</div>
</div>
</div>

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
placeholder="Enter pickup address"
/>
{/* Shows pickup address error under field - Project 4 */}
{errors.pickupAddress && <span className="error-text">{errors.pickupAddress}</span>}
</div>
</div>

<div className="form-row">
<div className="form-group">
<label htmlFor="pickupCity">Pickup City</label>
<input
type="text"
id="pickupCity"
name="pickupCity"
value={formData.pickupCity}
onChange={handleChange}
placeholder="Pickup city"
/>
{/* Shows pickup city error under field - Project 4 */}
{errors.pickupCity && <span className="error-text">{errors.pickupCity}</span>}
</div>

<div className="form-group state-group">
<label htmlFor="pickupState">State</label>
<select
id="pickupState"
name="pickupState"
value={formData.pickupState}
onChange={handleChange}
>
{states.map((state) => (
<option key={state} value={state}>
{state === "" ? "Select" : state}
</option>
))}
</select>
{/* Shows pickup state error under field - Project 4 */}
{errors.pickupState && <span className="error-text">{errors.pickupState}</span>}
</div>

<div className="form-group zip-group">
<label htmlFor="pickupZip">Pickup Zip</label>
<input
type="text"
id="pickupZip"
name="pickupZip"
value={formData.pickupZip}
onChange={handleChange}
placeholder="Zip"
/>
{/* Shows pickup zip error under field - Project 4 */}
{errors.pickupZip && <span className="error-text">{errors.pickupZip}</span>}
</div>

<div className="form-group date-group">
<label htmlFor="pickupDate">Pickup Date</label>
<input
type="date"
id="pickupDate"
name="pickupDate"
value={formData.pickupDate}
onChange={handleChange}
/>
{/* Shows pickup date error under field - Project 4 */}
{errors.pickupDate && <span className="error-text">{errors.pickupDate}</span>}
</div>

<div className="form-group time-group">
<label htmlFor="pickupTime">Pickup Time</label>
<select
id="pickupTime"
name="pickupTime"
value={formData.pickupTime}
onChange={handleChange}
>
<option value="">Select time</option>
{timeOptions.map((time) => (
<option key={time} value={time}>
{time}
</option>
))}
</select>
{/* Shows pickup time error under field - Project 4 */}
{errors.pickupTime && <span className="error-text">{errors.pickupTime}</span>}
</div>
</div>

<div className="rider-options">
<label className="options-title">Rider Needs</label>

<div className="checkbox-row">
<label className="checkbox-label">
<input
type="checkbox"
name="wheelchair"
checked={formData.wheelchair}
onChange={handleChange}
/>
Wheelchair
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="needsAssistance"
checked={formData.needsAssistance}
onChange={handleChange}
/>
Needs Assistance
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="hasAide"
checked={formData.hasAide}
onChange={handleChange}
/>
Has An Aide
</label>
</div>
</div>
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
placeholder="Enter destination address"
/>
{/* Shows destination address error under field - Project 4 */}
{errors.destinationAddress && <span className="error-text">{errors.destinationAddress}</span>}
</div>
</div>

<div className="form-row">
<div className="form-group">
<label htmlFor="destinationCity">Destination City</label>
<input
type="text"
id="destinationCity"
name="destinationCity"
value={formData.destinationCity}
onChange={handleChange}
placeholder="Destination city"
/>
{/* Shows destination city error under field - Project 4 */}
{errors.destinationCity && <span className="error-text">{errors.destinationCity}</span>}
</div>

<div className="form-group state-group">
<label htmlFor="destinationState">State</label>
<select
id="destinationState"
name="destinationState"
value={formData.destinationState}
onChange={handleChange}
>
{states.map((state) => (
<option key={state} value={state}>
{state === "" ? "Select" : state}
</option>
))}
</select>
{/* Shows destination state error under field - Project 4 */}
{errors.destinationState && <span className="error-text">{errors.destinationState}</span>}
</div>

<div className="form-group zip-group">
<label htmlFor="destinationZip">Destination Zip</label>
<input
type="text"
id="destinationZip"
name="destinationZip"
value={formData.destinationZip}
onChange={handleChange}
placeholder="Zip"
/>
{/* Shows destination zip error under field - Project 4 */}
{errors.destinationZip && <span className="error-text">{errors.destinationZip}</span>}
</div>
</div>
</div>

<div className="form-section">
<h2>Payment Method</h2>

<div className="form-group">
<label htmlFor="paymentMethod">Choose Payment Method</label>
<select
id="paymentMethod"
name="paymentMethod"
value={formData.paymentMethod}
onChange={handleChange}
>
<option value="">No Payment Selected</option>
<option value="Pay At Pickup">Pay At Pickup</option>
<option value="PayPal">PayPal</option>
<option value="Venmo">Venmo</option>
</select></div>

<p className="subtitle">Payment information is not stored in the system.</p>
</div>

<button type="submit" className="submit-btn">Submit Request</button>

</form>
);
}

export default RequestRidePage;