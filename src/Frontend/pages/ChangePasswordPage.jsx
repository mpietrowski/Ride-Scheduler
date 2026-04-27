// Shows the change password screen - moved from App.jsx

function ChangePasswordPage({
passwordData,
handlePasswordChange,
handleChangePasswordSubmit,
setShowChangePassword
}) {

return (
<div className="page">
<div className="form-card">
<h1>Change Password</h1>
<p className="subtitle">Enter your current password and your new password.</p>

<div className="form-section">
<div className="form-group">
<label htmlFor="currentPassword">Current Password</label>
<input
type="password"
id="currentPassword"
name="currentPassword"
value={passwordData.currentPassword}
onChange={handlePasswordChange}
placeholder="Enter current password"
/>
</div>

<div className="form-group">
<label htmlFor="newPassword">New Password</label>
<input
type="password"
id="newPassword"
name="newPassword"
value={passwordData.newPassword}
onChange={handlePasswordChange}
placeholder="Enter new password"
/>
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleChangePasswordSubmit}
>
Update Password
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowChangePassword(false)}
>
Back
</button>
</div>
</div>
</div>
</div>
);}

export default ChangePasswordPage;