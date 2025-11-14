import { useState } from "react";
import "./App.css";

const validUsers = [
  { email: "test@example.com", password: "Test@1234" },
  { email: "user@solumclinic.com.au", password: "Solum@123" },
];

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loggedInEmail, setLoggedInEmail] = useState("");

  const resetErrors = () => {
    setEmailError("");
    setPasswordError("");
    setGeneralError("");
  };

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
            {passwordError && <p className="error-text">{passwordError}</p>}
          </div>

          {generalError && <p className="error-text">{generalError}</p>}

          <button type="submit" className="primary-button">
            Login
          </button>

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
