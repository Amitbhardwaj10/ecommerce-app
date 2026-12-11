import {
	HiBars3,
	HiOutlineUserCircle,
	HiOutlineShoppingCart,
	HiMiniChevronDown,
	HiOutlineHeart,
	HiOutlineArrowLeft,
} from "react-icons/hi2";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useCategories from "../hooks/useCategories";
import userImage from "../assets/user.png";
import { useDispatch, useSelector } from "react-redux";
import Dropdown from "./subComponents/Dropdown";
import { setCategory } from "../store/features/filters/filterSlice";

function Navbar({ onToggleSidebar, showBackButton, pageTitle }) {
	const { categories } = useCategories();
	const [showDropdown, setShowDropdown] = useState(false);
	const dropdownRef = useRef();
	const dispatch = useDispatch();
	const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
	const cartItemsQuantity = useSelector((state) => state.cart.cartItems.length);
	const navigate = useNavigate();
	const Logo = "TechStore";
	const BrandMark = () => <svg className="brand-symbol" viewBox="0 0 36 36" aria-hidden="true"><path d="M8 8h8v3h-5v5H8V8Zm20 0v8h-3v-5h-5V8h8ZM8 20h3v5h5v3H8v-8Zm20 0v8h-8v-3h5v-5h3Z" fill="currentColor"/><path d="M13 18h10M18 13v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="18" cy="18" r="2" fill="currentColor"/></svg>;

	// function to hide dropdown if clicks anywhere
	useEffect(() => {
		function handleClickOutside(event) {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setShowDropdown(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	return (
		<>
			<header className="shop-header">
				<nav className="shop-header-inner">
					{/* Left: Hamburger, Logo, Nav Links */}
					<div className="flex items-center min-w-0">
						{showBackButton ? (
							<>
								<button
									onClick={() => navigate(-1)}
									className="lg:hidden flex items-center justify-center w-10 h-10 text-[var(--color-ink)] cursor-pointer"
									aria-label="Go back"
								>
									<HiOutlineArrowLeft className="w-6 h-6" />
								</button>

								{pageTitle && (
										<h2 className="nav-page-title truncate lg:hidden font-bold sm:text-lg lg:text-xl">
										{pageTitle}
									</h2>
								)}

								{!pageTitle && (
									<Link to="/" className="brand-lockup lg:hidden">
										<span className="brand-mark"><BrandMark /></span>{Logo}
									</Link>
								)}

								<div className="hidden lg:flex pl-1 sm:px-3 items-center justify-center min-w-0">
									<Link
										to="/"
									className="brand-lockup"
									>
										<span className="brand-mark"><BrandMark /></span>{Logo}
									</Link>
								</div>
							</>
						) : (
							<>
								<button type="button" className="menu-icon" onClick={onToggleSidebar} aria-label="Open navigation menu">
									<HiBars3 aria-hidden="true" />
								</button>
								<div className="logo-div md:mr-4 sm:px-3 flex items-center justify-center min-w-0">
									<Link
										to="/"
									className="brand-lockup"
									>
										<span className="brand-mark"><BrandMark /></span>{Logo}
									</Link>
								</div>
							</>
						)}

						<div className="items-div min-w-0 flex-1 hidden lg:block">
							<ul className="header-categories">
								{categories.map((item) => {
									const categoryName = item.category || item.name;
									return <li key={item.id ?? categoryName}><Link
										to="/products"
										onClick={() => dispatch(setCategory([categoryName]))}
										className="whitespace-nowrap"
									>
										{categoryName}
									</Link></li>;
								})}
							</ul>
						</div>
					</div>

					{/* Right: Profile, Wishlist, Cart */}
					<div
						className="header-actions"
						ref={dropdownRef}
					>
						<div className="profile-menu-anchor">
						<button
							type="button"
							className="header-action profile-trigger"
							onClick={() => setShowDropdown(!showDropdown)}
							aria-haspopup="true"
							aria-expanded={showDropdown}
							aria-label="User profile menu"
						>
							{isLoggedIn ? (
								<img
									className="w-6 h-6 rounded-full object-cover"
									src={userImage}
									alt="avatar"
								/>
							) : (
								<HiOutlineUserCircle className="h-6 w-6" />
							)}
							<small>Profile</small>
							<HiMiniChevronDown className="sm:block hidden h-6 w-6" />
						</button>
						{showDropdown && <Dropdown onClose={() => setShowDropdown(false)} />}
						</div>

						<button type="button" className="header-action" onClick={() => navigate("/wishlist")} aria-label="Go to wishlist">
							<HiOutlineHeart className="h-6 w-6" />
							<small className="sm:block hidden">Wishlist</small>
						</button>

						<button type="button" className="header-action relative" onClick={() => navigate("/checkout/cart")} aria-label="Go to cart">
							<div className="relative inline-block">
								<HiOutlineShoppingCart className="h-6 w-6" />
								{cartItemsQuantity > 0 && (
									<span
										className="absolute w-[18px] h-[18px] top-0.5 right-0.5 text-center text-[11px] leading-[18px] font-bold text-primary bg-white rounded-full border border-primary"
										style={{ transform: "translate(50%,-50%)" }}
									>
										{cartItemsQuantity}
									</span>
								)}
							</div>
							<span className="sm:block hidden">Cart</span>
						</button>
					</div>
				</nav>
			</header>
		</>
	);
}

export default Navbar;
