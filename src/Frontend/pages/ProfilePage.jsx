// Shows the rider account page - moved from App.jsx
function ProfilePage({
profileData,
profileErrors,
handleProfileChange,
handleProfileSubmit
}) {

return (
<div className="form-section">
<h2>My Account</h2>

<div className="form-row">
<div className="form-group">
<label htmlFor="profileFirstName">First Name</label>
<input
type="text"
id="profileFirstName"
name="firstName"
value={profileData.firstName}
onChange={handleProfileChange}
placeholder="First name"
/>
{/* Shows first name error under field - Project 4 */}
{profileErrors.firstName && <span className="error-text">{profileErrors.firstName}</span>}
</div>

<div className="form-group">
<label htmlFor="profileLastName">Last Name</label>
<input
type="text"
id="profileLastName"
name="lastName"
value={profileData.lastName}
onChange={handleProfileChange}
placeholder="Last name"
/>
{/* Shows last name error under field - Project 4 */}
{profileErrors.lastName && <span className="error-text">{profileErrors.lastName}</span>}
</div>

<div className="form-group">
<label htmlFor="profilePhoneNumber">Phone Number</label>
<input
type="text"
id="profilePhoneNumber"
name="phoneNumber"
value={profileData.phoneNumber}
onChange={handleProfileChange}
placeholder="123-456-7890"
/>
{/* Shows phone error under field - Project 4 */}
{profileErrors.phoneNumber && <span className="error-text">{profileErrors.phoneNumber}</span>}
</div>
</div>

<div className="rider-options">
<label className="options-title">Rider Needs</label>

<div className="checkbox-row">
<label className="checkbox-label">
<input
type="checkbox"
name="wheelchair"
checked={profileData.wheelchair}
onChange={handleProfileChange}
/>
Wheelchair
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="needsAssistance"
checked={profileData.needsAssistance}
onChange={handleProfileChange}
/>
Needs Assistance
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="hasAide"
checked={profileData.hasAide}
onChange={handleProfileChange}
/>
Has An Aide
</label>
</div>
</div>

<div className="form-group">
<label htmlFor="profileNotes">Rider Notes</label>
<input
type="text"
id="profileNotes"
name="notes"
value={profileData.notes}
onChange={handleProfileChange}
placeholder="Add rider notes here"
/>
</div>

<button
type="button"
className="submit-btn"
onClick={handleProfileSubmit}
>
Save Account Details
</button>
</div>
);
}

export default ProfilePage;