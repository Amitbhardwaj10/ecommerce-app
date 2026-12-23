import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import useSignOut from "../../hooks/useSignOut";
import {
	HiOutlineHeart,
	HiOutlineShoppingBag,
	HiOutlineArrowRightOnRectangle,
	HiOutlineSparkles, HiOutlineClipboardDocumentList,
	HiArrowRight,
} from "react-icons/hi2";

function Dropdown({ onClose }) {
	const handleLogout = useSignOut(onClose);
	const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
	const user = useSelector((state) => state.auth.user);
	const cartCount = useSelector((state) => state.cart.cartItems.length);
	const wishlistCount = useSelector((state) => state.wishlist.wishlistItems.length);

	const firstName = user?.fullname?.split(" ")[0] || user?.username || "there";
	const initial = firstName.charAt(0).toUpperCase();

	return (
		<div className="dropdown-panel absolute top-full right-0 z-40 focus:outline-none">
			{isLoggedIn ? (
				<>
					<div className="dropdown-account flex items-center gap-3">
						<div className="dropdown-avatar" aria-hidden="true">
							{initial}
						</div>
						<div className="min-w-0">
							<p className="dropdown-greeting truncate">Hello, {firstName}</p>
							<p className="dropdown-username truncate">@{user?.username}</p>
						</div>
					</div>

					<div className="dropdown-links">
						<Link to="/products" className="dropdown-item" onClick={onClose}>
							<HiOutlineSparkles className="dropdown-item-icon" aria-hidden="true" />
							<span>Browse Collection</span>
						</Link>
						<Link to="/orders" className="dropdown-item" onClick={onClose}>
							<HiOutlineClipboardDocumentList className="dropdown-item-icon" aria-hidden="true" />
							<span>My Orders</span>
						</Link>
						<Link to="/wishlist" className="dropdown-item" onClick={onClose}>
							<HiOutlineHeart className="dropdown-item-icon" aria-hidden="true" />
							<span>Wishlist</span>
							{wishlistCount > 0 && <span className="dropdown-pill">{wishlistCount}</span>}
						</Link>
						<Link to="/checkout/cart" className="dropdown-item" onClick={onClose}>
							<HiOutlineShoppingBag className="dropdown-item-icon" aria-hidden="true" />
							<span>My Cart</span>
							{cartCount > 0 && <span className="dropdown-pill">{cartCount}</span>}
						</Link>
					</div>

					<div className="dropdown-footer">
						<button type="button" className="dropdown-logout" onClick={handleLogout}>
							<HiOutlineArrowRightOnRectangle className="dropdown-item-icon" aria-hidden="true" />
							<span>Sign out</span>
						</button>
					</div>
				</>
			) : (
				<>
					<div className="dropdown-welcome">
						<span className="dropdown-eyebrow">ACCOUNT</span>
						<p className="dropdown-welcome-title">Welcome to TechStore</p>
						<p className="dropdown-welcome-sub">
							Save favorites, track orders &amp; check out faster.
						</p>
					</div>

					<div className="dropdown-auth-stack">
						<Link className="dropdown-signup" to="/auth/signup" onClick={onClose}>
							<span>Create account</span>
							<HiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
						</Link>
						<Link className="dropdown-login" to="/auth/login" onClick={onClose}>
							Sign in
						</Link>
					</div>

					<div className="dropdown-quick-links">
						<Link to="/wishlist" className="dropdown-quick-link" onClick={onClose}>
							<HiOutlineHeart className="w-4 h-4" aria-hidden="true" />
							<span>Wishlist</span>
						</Link>
						<Link to="/checkout/cart" className="dropdown-quick-link" onClick={onClose}>
							<HiOutlineShoppingBag className="w-4 h-4" aria-hidden="true" />
							<span>Cart</span>
						</Link>
					</div>
				</>
			)}
		</div>
	);
}

export default Dropdown;
