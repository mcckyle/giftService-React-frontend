//****************************************************************************************
// Filename: Register.jsx
// Date: 19 December 2026
// Author: Kyle McColgan
// Description: This file contains the Register component for the GiftPlanner project.
//****************************************************************************************

import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/AuthService";
import { AuthContext } from "../../context/AuthContext";
import "../Auth/Auth.css";

export default function Register() {
    const { register, handleSubmit, getValues, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { setAccessToken, setUser } = useContext(AuthContext);
	const [errorMessage, setErrorMessage] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	
	async function onSubmit(data) {
		setErrorMessage("");
		setIsSubmitting(true);
		
		try
        {
			const { confirmPassword, ...accountDetails } = data;
			const response = await registerUser({
				username: data.username.trim(),
				email: data.email.trim(),
				password: data.password,
			});
			
			setAccessToken(response.accessToken);
			setUser({ username: response.username, email: response.email });
			
			navigate("/dashboard", { replace: true });
        }
        catch
        {
            setErrorMessage("Unable to create your account! Please try again.");
        }
		finally
		{
			setIsSubmitting(false);
		}
    };

    return (
      <div className="auth-container">
	    <form className="auth-card" onSubmit={handleSubmit(onSubmit)} noValidate>
		  <header className="auth-header">
		    <p className="auth-eyebrow">Gift Planner</p>
		    <h1>Create Account</h1>
			<p>Plan gifts simply and thoughtfully.</p>
		  </header>
		  
		  {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
		  
		  {/* Username Field. */}
		  <div className="auth-fields">
		    <div className="auth-field">
			<label htmlFor="register-username">Username</label>
		    <input
			  id="register-username"
		      className="auth-input"
			  type="text"
			  autoComplete="username"
			  aria-invalid={Boolean(errors.username)}
			  aria-describedby={
				  errors.username
				    ? "register-username-error"
					: undefined
			  }
			  {...register("username", {
				  required: "Enter a username.",
				  validate: (value) =>
				    Boolean(value.trim()) ||
					"Enter a username."
			  })}
		    />
		    {errors.username && (
			  <p
			    className="input-error"
				id="register-username-error"
			  >
			    {errors.username.message}
			  </p>
			)}
		  </div>
		  
		    {/* Email Field. */}
			<div className="auth-field">
			  <label htmlFor="register-email">Email address</label>
		    <input
			  id="register-email"
		      className="auth-input"
			  type="email"
			  autoComplete="email"
			  aria-invalid={Boolean(errors.email)}
			  aria-describedby={
				  errors.email
				    ? "register-email-error"
					: undefined
			  }
			  {...register("email", {
				  required: "Enter your email address.",
				  pattern: {
					  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
					  message: "Enter a valid email address.",
				  },
			  })}
		    />
		    {errors.email && (
			  <p
			    className="input-error"
				id="register-email-error"
			  >
			    {errors.email.message}
			  </p>
			)}
		  </div>
		  
		    {/* Password Field. */}
			<div className="auth-field">
			  <label htmlFor="register-password">Password</label>
		    <input
			  id="register-password"
		      className="auth-input"
			  type="password"
			  autoComplete="new-password"
			  aria-invalid={Boolean(errors.password)}
			  aria-describedby={
				  errors.password
				    ? "register-password-error"
					: undefined
			  }
			  {...register("password", {
				  required: "Enter a password.",
			  })}
		    />
		    {errors.password && (
			  <p
			    className="input-error"
				id="register-password-error"
			  >
			    {errors.password.message}
			  </p>
			)}
		  </div>
		  
		    {/* Confirm Password Field. */}
			<div className="auth-field">
			<label htmlFor="register-confirm-password">Confirm password</label>
		    <input
			  id="register-confirm-password"
		      className="auth-input"
			  type="password"
			  autoComplete="new-password"
			  aria-invalid={Boolean(errors.confirmPassword)}
			  aria-describedby={
				  errors.confirmPassword
				    ? "register-confirm-password-error"
					: undefined
			  }
			  {...register("confirmPassword", {
				  required: "Confirm your password.",
				  validate: (value) =>
				    value === getValues("password") ||
					"Passwords do not match."
			  })}
		    />
		    {errors.confirmPassword && (
			  <p
			    className="input-error"
				id="register-confirm-password-error"
			  >
			    {errors.confirmPassword.message}
			  </p>
			)}
		  </div>
		</div>
		  
		  {/* Submit Button. */}
		  <button
		    className="auth-button"
			type="submit"
			disabled={isSubmitting}
		  >
		    {isSubmitting ? "Creating account…" : "Create account"}
		  </button>
		  
		  <p className="auth-footer">
		    Already have an account?{" "}
			  <Link to="/login">Sign in</Link>
		  </p>
		</form>
	  </div>
	);
};