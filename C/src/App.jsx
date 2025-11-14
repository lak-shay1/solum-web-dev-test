// Solum Clinic Login UI
// Purpose: Provides a minimal client-side login experience with basic credential validation
// and clear inline error reporting. Uses controlled inputs and custom validation (no native form validation).
import { useState } from "react";
import "./App.css";

// Demo-only credential store used for client-side verification.
// In production, authentication must be handled server-side; this array is purely for UI behavior.
const validUsers = [
  { email: "test@example.com", password: "Test@1234" },
  { email: "user@solumclinic.com.au", password: "Solum@123" },
];

function App() {
  // Form inputs (controlled components)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Field-specific validation messages; rendered inline under inputs for clarity.
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  // Non-field-specific error for credential mismatch after format checks pass.
  const [generalError, setGeneralError] = useState("");

  // Auth state used to switch between login form and welcome view.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState("");

  // Utility: clear all error messages before a new validation pass.
  const resetErrors = () => {
    setEmailError("");
    setPasswordError("");
    setGeneralError("");
  };

  /**
   * Validate password complexity rules.
   * Rules (in order):
   * - Length between 8 and 16
   * - At least one uppercase letter
   * - At least one lowercase letter
   * - At least one digit
   * - At least one non-alphanumeric symbol
   * Returns an empty string when valid, or a user-facing error message otherwise.
   */
  const validatePassword = (pwd) => {
    if (pwd.length < 8 || pwd.length > 16) {
      return "Password must be between 8 and 16 characters.";
    }
    if (!/[A-Z]/.test(pwd)) {
      return "Password must contain at least one uppercase letter.";
    }
    if (!/[a-z]/.test(pwd)) {
      return "Password must contain at least one lowercase letter.";
    }
    if (!/[0-9]/.test(pwd)) {
      return "Password must contain at least one number.";
    }
    if (!/[^A-Za-z0-9]/.test(pwd)) {
      return "Password must contain at least one symbol.";
    }
    return "";
  };

  /**
   * Submit handler: performs ordered validation then credential verification.
   * Flow:
   * 1) Prevent default submit and clear prior errors.
   * 2) Validate email presence and registration.
   * 3) Validate password format (complexity only).
   * 4) If both pass, verify password against the registered user.
   * 5) Set auth state on success, or render appropriate error.
   * UI notes: Uses noValidate on <form> to rely on custom messages.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    resetErrors();

    let hasError = false;

    // Email validation
    if (!email.trim()) {
      setEmailError("Email must not be empty.");
      hasError = true;
    }

    const user = validUsers.find((u) => u.email === email.trim());

    if (!user) {
      setEmailError("This email is not registered.");
      hasError = true;
    }

    // Password validation (format)
    const pwdError = validatePassword(password);
    if (pwdError) {
      setPasswordError(pwdError);
      hasError = true;
    }

    if (hasError) return;

    // At this point email exists & password format is ok → check credentials
    if (user.password !== password) {
      setGeneralError("Email exists, but the password is incorrect.");
      return;
    }

    // Successful login
    setIsLoggedIn(true);
    setLoggedInEmail(user.email);
  };

  /**
   * Logout handler: resets auth and form state for a fresh session.
   */
  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInEmail("");
    setEmail("");
    setPassword("");
    resetErrors();
  };

  if (isLoggedIn) {
    return (
      <div className="app-container">
        <div className="card">
          <h1 className="title">Welcome, {loggedInEmail}!</h1>
          <p className="subtitle">You have successfully logged in.</p>
          {/* Primary action to terminate the session and return to the login form */}
          <button className="primary-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Solum Clinic Login</h1>
        <p className="subtitle">Sign in to access your dashboard</p>

        {/* Custom validation messages; native browser validation disabled via noValidate */}
        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
            />
            {/* Field-level error for email input */}
            {emailError && <p className="error-text">{emailError}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            {/* Field-level error for password format violations */}
            {passwordError && <p className="error-text">{passwordError}</p>}
          </div>

          {/* Cross-field error for credential mismatch */}
          {generalError && <p className="error-text">{generalError}</p>}

          {/* Primary submit action */}
          <button type="submit" className="primary-button">
            Login
          </button>

          {/* Secondary action: placeholder for future recovery flow */}
          <button
            type="button"
            className="link-button"
            onClick={() =>
              alert("This is a demo. Forgot password is not implemented.")
            }
          >
            Forgot password?
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
