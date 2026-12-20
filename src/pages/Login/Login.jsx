//****************************************************************************************
// Filename: Login.jsx
// Date: 19 December 2026
// Author: Kyle McColgan
// Description: This file contains the Login component for the GiftPlanner project.
//****************************************************************************************

import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "../Auth/Auth.css";

export default function Login() {
	const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    const [errorMessage, setErrorMessage] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);
	
	async function onSubmit(data) {
		setErrorMessage("");
		setIsSubmitting(true);
		
		try
        {
			await login({
				email: data.email.trim(),
				password: data.password,
			});
            navigate("/dashboard", { replace: true });
        }
        catch
        {
            setErrorMessage("Invalid email address or password!");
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
		    <h1>Welcome back</h1>
			<p>Sign in to continue planning.</p>
		  </header>
		  
		  {errorMessage && <p className="auth-error" role="alert">{errorMessage}</p>}
		  
		  <div className="auth-fields">
		    <div className="auth-field">
			<label htmlFor="login-email">Email address</label>
		    <input
			  id="login-email"
		      className="auth-input"
			  type="email"
			  autoComplete="email"
			  aria-invalid={Boolean(errors.email)}
			  aria-describedby={
				  errors.email ? "login-email-error" : undefined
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
				id="login-email-error"
			  >
			    {errors.email.message}
			  </p>
			)}
		  </div>
		  
		  <div className="auth-field">
		    <label htmlFor="login-password">Password</label>
		    <input
			  id="login-password"
		      className="auth-input"
			  type="password"
			  autoComplete="current-password"
			  aria-invalid={Boolean(errors.password)}
			  aria-describedby={
				  errors.password
				    ? "login-password-error"
					: undefined
			  }
			  {...register("password", {
				  required: "Enter your password.",
			  })}
		    />
		    {errors.password && (
			  <p
			    className="input-error"
				id="login-password-error"
			  >
			    {errors.password.message}
			  </p>
			)}
		  </div>
		</div>
		  
		  <button className="auth-button" type="submit" disabled={isSubmitting}>
			  {isSubmitting ? "Signing in…" : "Sign in"}
		  </button>
		  
		  <p className="auth-footer">
		    New here?{" "}
			<Link to="/register">Create an account</Link>
		  </p>
		</form>
	  </div>
	);
};