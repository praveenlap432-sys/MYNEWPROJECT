import React from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  return (
    <div className="forgot-container">
      <div className="forgot-box">
        <h2>Reset Password</h2>

        <form>
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <button type="submit">Send Reset Link</button>
        </form>

        <div className="forgot-links">
          <Link to="/">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
