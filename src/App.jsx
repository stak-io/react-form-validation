
import React, { useState } from "react";
import "./App.css";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const errors = {
    name: formData.name.trim() ? "" : "Name is required.",

    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ? ""
      : "Please enter a valid email address.",

    password:
      formData.password.length >= 8
        ? ""
        : "Password must be at least 8 characters.",

    confirmPassword:
      formData.confirmPassword === formData.password &&
      formData.confirmPassword !== ""
        ? ""
        : "Passwords do not match.",
  };

  const isValid = Object.values(errors).every(
    (error) => error === ""
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (isValid) {
      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    }
  }

  return (
    <div className="page-container">
      <div className="form-card">
        <h1>Create Account</h1>
        <p className="subtitle">
          Fill in the details to register.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
            {formData.name && errors.name && (
              <p className="error">{errors.name}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {formData.email && errors.email && (
              <p className="error">{errors.email}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange}
            />
            {formData.password && errors.password && (
              <p className="error">{errors.password}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {formData.confirmPassword &&
              errors.confirmPassword && (
                <p className="error">
                  {errors.confirmPassword}
                </p>
              )}
          </div>

          <button type="submit" disabled={!isValid}>
            Create Account
          </button>

          {submitted && (
            <p className="success">
              Registration successful!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
export default RegistrationForm;
