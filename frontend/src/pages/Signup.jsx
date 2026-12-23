import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import { showToast } from "../store/features/toast/toastSlice";
import { startLoading, stopLoading } from "../store/features/loading/loadingSlice";
import { HiEye, HiEyeSlash } from "react-icons/hi2";

function Signup() {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({ fullname: "", username: "", password: "" });
	const [showPassword, setShowPassword] = useState(false);
	const dispatch = useDispatch();
	const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

	function handleChange(event) {
		setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
	}

	const handleSubmit = async (event) => {
		event.preventDefault();
		dispatch(startLoading());
		try {
			const response = await api.post("/auth/register", formData);
			setFormData({ fullname: "", username: "", password: "" });
			navigate("/auth/login");
			dispatch(showToast({ message: response.data || "User registered successfully!", type: "success" }));
		} catch (error) {
			let errorMessage = "Something went wrong. Try again.";
			if (error.response) {
				errorMessage = error.response.data.message || error.response.data || "Signup failed.";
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
			<div className="auth-shell auth-shell-login auth-shell-signup">
				<aside className="auth-promo">
					<Link to="/" className="auth-brand">
						<span className="auth-brand-mark" aria-hidden="true">TS</span>
						TechStore
					</Link>
					<div className="auth-promo-copy">
						<span className="auth-promo-kicker">Set up your account</span>
						<h1>Make more of your everyday tech.</h1>
						<p>Save your favorite gear, keep track of orders, and make your next setup your own.</p>
					</div>
					<div className="auth-promo-footer"><span /> Your gear, all in one place</div>
				</aside>

				<section className="auth-panel" aria-labelledby="signup-heading">
					<div className="auth-panel-heading">
						<span className="eyebrow">Join TechStore</span>
						<h2 id="signup-heading">Create your account</h2>
						<p>It only takes a moment to get started.</p>
					</div>
					<form className="auth-login-form" onSubmit={handleSubmit}>
						<div className="auth-field">
							<label htmlFor="fullname">Full name</label>
							<input id="fullname" name="fullname" type="text" value={formData.fullname} onChange={handleChange} required autoComplete="name" placeholder="Enter your full name" />
						</div>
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
								placeholder="Choose a username"
							/>
						</div>
						<div className="auth-field">
							<label htmlFor="password">Password</label>
							<div className="auth-password-control">
							<input
								id="password"
								name="password"
								type={showPassword ? "text" : "password"}
								pattern="[A-Za-z0-9]{6,20}"
								title="Password must be 6-20 characters long and use letters and numbers."
								value={formData.password}
								onChange={handleChange}
								required
								autoComplete="new-password"
								placeholder="Create a password"
							/>
								<button type="button" className="auth-password-toggle" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
									{showPassword ? <HiEyeSlash aria-hidden="true" /> : <HiEye aria-hidden="true" />}
								</button>
							</div>
						</div>
						<button type="submit" className="button-primary auth-submit">Create account</button>
					</form>
					<p className="auth-signup-prompt">Already have an account? <Link to="/auth/login">Sign in</Link></p>
				</section>
			</div>
		</main>
	);
}

export default Signup;
