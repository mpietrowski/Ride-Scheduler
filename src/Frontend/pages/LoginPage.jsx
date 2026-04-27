// Handles login, register, and forgot password screens - moved from App.jsx
function LoginPage({
loginData,
handleLoginChange,
handleLoginSubmit,
loginErrors,
showRegister,
setShowRegister,
registerData,
handleRegisterChange,
handleRegisterSubmit,
registerErrors,
showForgotPassword,
setShowForgotPassword,
forgotPasswordData,
handleForgotPasswordChange,
handleForgotPasswordSubmit,
forgotPasswordErrors,
message,
messageType
}) {

return (
<div className="page">
<div className="form-card">
<h1>Ride Scheduler Login</h1>
<p className="subtitle">Please log in to continue.</p>

{message && (
<p className={messageType === "success" ? "message-box success-message" : "message-box error-message"}>
{message}
</p>
)}


{showRegister ? (
<div className="form-section">
<h2>Create Account</h2>

<div className="form-row">
<div className="form-group">
<label htmlFor="registerUsername">Username</label>
<input
type="text"
id="registerUsername"
name="username"
value={registerData.username}
onChange={handleRegisterChange}
placeholder="Create username"
/>
{/* Shows username error under field - Project 4 */}
{registerErrors.username && <span className="error-text">{registerErrors.username}</span>}
</div>

<div className="form-group">
<label htmlFor="registerPassword">Password</label>
<input
type="password"
id="registerPassword"
name="password"
value={registerData.password}
onChange={handleRegisterChange}
placeholder="Create password"
/>
{/* Shows password error under field - Project 4 */}
{registerErrors.password && <span className="error-text">{registerErrors.password}</span>}
</div>
</div>

<div className="form-row">
<div className="form-group">
<label htmlFor="registerFirstName">First Name</label>
<input
type="text"
id="registerFirstName"
name="firstName"
value={registerData.firstName}
onChange={handleRegisterChange}
placeholder="First name"
/>
{/* Shows first name error under field - Project 4 */}
{registerErrors.firstName && <span className="error-text">{registerErrors.firstName}</span>}
</div>

<div className="form-group">
<label htmlFor="registerLastName">Last Name</label>
<input
type="text"
id="registerLastName"
name="lastName"
value={registerData.lastName}
onChange={handleRegisterChange}
placeholder="Last name"
/>
{/* Shows last name error under field - Project 4 */}
{registerErrors.lastName && <span className="error-text">{registerErrors.lastName}</span>}
</div>

<div className="form-group">
<label htmlFor="registerPhoneNumber">Phone Number</label>
<input
type="text"
id="registerPhoneNumber"
name="phoneNumber"
value={registerData.phoneNumber}
onChange={handleRegisterChange}
placeholder="123-456-7890"
/>
{/* Shows phone error under field - Project 4 */}
{registerErrors.phoneNumber && <span className="error-text">{registerErrors.phoneNumber}</span>}
</div>
</div>

<div className="rider-options">
<label className="options-title">Rider Needs</label>

<div className="checkbox-row">
<label className="checkbox-label">
<input
type="checkbox"
name="wheelchair"
checked={registerData.wheelchair}
onChange={handleRegisterChange}
/>
Wheelchair
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="needsAssistance"
checked={registerData.needsAssistance}
onChange={handleRegisterChange}
/>
Needs Assistance
</label>

<label className="checkbox-label">
<input
type="checkbox"
name="hasAide"
checked={registerData.hasAide}
onChange={handleRegisterChange}
/>
Has An Aide
</label>
</div>
</div>

<div className="form-group">
<label htmlFor="registerNotes">Rider Notes</label>
<input
type="text"
id="registerNotes"
name="notes"
value={registerData.notes}
onChange={handleRegisterChange}
placeholder="Wheelchair use, assistance needs, or other notes"
/>
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleRegisterSubmit}
>
Register
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowRegister(false)}
>
Back To Login
</button>
</div>
</div>
) : showForgotPassword ? (
<div className="form-section">
<h2>Forgot Password</h2>

<div className="form-group">
<label htmlFor="forgotUsername">Username</label>
<input
type="text"
id="forgotUsername"
name="username"
value={forgotPasswordData.username}
onChange={handleForgotPasswordChange}
placeholder="Enter username"
/>
{/* Shows username error under field - Project 4 */}
{forgotPasswordErrors.username && <span className="error-text">{forgotPasswordErrors.username}</span>}
</div>

<div className="form-group">
<label htmlFor="forgotNewPassword">New Password</label>
<input
type="password"
id="forgotNewPassword"
name="newPassword"
value={forgotPasswordData.newPassword}
onChange={handleForgotPasswordChange}
placeholder="Enter new password"
/>
{/* Shows password error under field - Project 4 */}
{forgotPasswordErrors.newPassword && <span className="error-text">{forgotPasswordErrors.newPassword}</span>}
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleForgotPasswordSubmit}
>
Reset Password
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowForgotPassword(false)}
>
Back To Login
</button>
</div>
</div>
) : (
<div className="form-section">
<h2>Login</h2>

<div className="form-group">
<label htmlFor="loginUsername">Username</label>
<input
type="text"
id="loginUsername"
name="username"
value={loginData.username}
onChange={handleLoginChange}
placeholder="Enter username"
/>
{/* Shows username error under field - Project 4 */}
{loginErrors.username && <span className="error-text">{loginErrors.username}</span>}
</div>

<div className="form-group">
<label htmlFor="loginPassword">Password</label>
<input
type="password"
id="loginPassword"
name="password"
value={loginData.password}
onChange={handleLoginChange}
placeholder="Enter password"
/>
{/* Shows password error under field - Project 4 */}
{loginErrors.password && <span className="error-text">{loginErrors.password}</span>}
</div>

<div className="auth-buttons">
<button
type="button"
className="submit-btn"
onClick={handleLoginSubmit}
>
Login
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowRegister(true)}
>
Create Account
</button>

<button
type="button"
className="submit-btn"
onClick={() => setShowForgotPassword(true)}
>
Forgot Password
</button>
</div>
</div>
)}

</div>
</div>
);
}

export default LoginPage;