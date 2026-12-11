import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";
import { showToast } from "../../store/features/toast/toastSlice";

function Dropdown({ onClose }) {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
	const user = useSelector((state) => state.auth.user);

	const handleLogout = () => {
		onClose?.();
		dispatch(showToast({ message: "Logout Successfully!", type: "success" }));
		dispatch(logout());
		navigate("/");
	};

	return (
		<div className="dropdown-panel absolute top-full right-0 mt-2 p-4 w-52 focus:outline-none z-40">
			{isLoggedIn ? (
				<>
					<div className="dropdown-account">
						<p className="dropdown-greeting">
							Hello, {user?.fullname?.split(" ")[0]}
						</p>
						<p className="dropdown-username">@{user?.username}</p>
					</div>

					<div className="dropdown-links">
						<Link to="/" onClick={onClose}>Orders</Link>
						<Link to="/wishlist" onClick={onClose}>Wishlist</Link>

						<button type="button" className="dropdown-logout" onClick={handleLogout}>
							Logout
						</button>
					</div>
				</>
			) : (
				<div className="dropdown-links">
					<Link className="dropdown-signup" to="/auth/signup" onClick={onClose}>Create an account</Link>
					<Link className="dropdown-login" to="/auth/login" onClick={onClose}>Log in</Link>
				</div>
			)}
		</div>
	);
}

export default Dropdown;
