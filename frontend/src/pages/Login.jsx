import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../store/features/auth/authSlice";
import { showToast } from "../store/features/toast/toastSlice";
import { startLoading, stopLoading } from "../store/features/loading/loadingSlice";
import { HiEye, HiEyeSlash } from "react-icons/hi2";

function Login() {
	const [formData, setFormData] = useState({ username: "", password: "" });
	const [showPassword, setShowPassword] = useState(false);
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

	function handleChange(event) {
		setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
	}

	const handleSubmit = async (event) => {
		event.preventDefault();
		dispatch(startLoading());
		try {
			const response = await api.post("/auth/login", formData);
			setFormData({ username: "", password: "" });
			dispatch(showToast({ message: response.data.message || "Login successful!", type: "success" }));
			dispatch(login(response.data.user));
			navigate("/");
		} catch (error) {
			let errorMessage = "Something went wrong. Try again.";
			if (error.response) {
				errorMessage = error.response.data.message || error.response.data || "Login failed.";
			} else if (error.request) {
				errorMessage = "No response from server. Try again later.";
			}
			dispatch(showToast({ message: errorMessage, type: "error" }));
		} finally {
			dispatch(stopLoading());
		}
	};

	useEffect(() => {
		if (isLoggedIn) navigate("/", { replace: true });
	}, [isLoggedIn, navigate]);

	return (
		<main className="auth-stage">
			<div className="auth-shell auth-shell-login">
				<aside className="auth-promo">
					<Link to="/" className="auth-brand">
						<span className="auth-brand-mark" aria-hidden="true">TS</span>
						TechStore
					</Link>
					<div className="auth-promo-copy">
						<span className="auth-promo-kicker">A better setup starts here</span>
						<h1>Good gear makes room for great work.</h1>
						<p>Sign in to keep your tech essentials, orders, and wishlist close at hand.</p>
					</div>
					<div className="auth-promo-footer"><span /> Tech for your everyday setup</div>
				</aside>

				<section className="auth-panel" aria-labelledby="login-heading">
					<div className="auth-panel-heading">
						<span className="eyebrow">Welcome back</span>
						<h2 id="login-heading">Sign in to your account</h2>
						<p>Enter your details to continue to TechStore.</p>
					</div>
					<form className="auth-login-form" onSubmit={handleSubmit}>
						<div className="auth-field">
							<label htmlFor="username">Username</label>
							<input
								id="username"
								name="username"
								type="text"
								pattern="[A-Za-z0-9@]{3,20}"
								title="Username can contain letters, numbers, @ and be 3-20 characters long."
								value={formData.username}
								onChange={handleChange}
								required
								autoComplete="username"
								placeholder="Enter your username"
							/>
						</div>
						<div className="auth-field">
							<label htmlFor="password">Password</label>
							<div className="auth-password-control">
							<input
								id="password"
								name="password"
								type={showPassword ? "text" : "password"}
								pattern="[A-Za-z0-9@]{6,20}"
								title="Password must be 6-20 characters long and may contain letters, numbers, and @."
								value={formData.password}
								onChange={handleChange}
								required
								autoComplete="current-password"
								placeholder="Enter your password"
							/>
								<button type="button" className="auth-password-toggle" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
									{showPassword ? <HiEyeSlash aria-hidden="true" /> : <HiEye aria-hidden="true" />}
								</button>
							</div>
						</div>
						<button type="submit" className="button-primary auth-submit">Sign in</button>
					</form>
					<p className="auth-signup-prompt">New to TechStore? <Link to="/auth/signup">Create an account</Link></p>
				</section>
			</div>
		</main>
	);
}

export default Login;
