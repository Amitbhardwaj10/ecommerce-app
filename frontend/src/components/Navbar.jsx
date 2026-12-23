import {
	HiBars3,
	HiOutlineUserCircle,
	HiOutlineShoppingCart,
	HiMiniChevronDown,
	HiOutlineHeart,
	HiChevronLeft,
} from "react-icons/hi2";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useMatch, useNavigate } from "react-router-dom";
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
	const { pathname } = useLocation();
	const isProductDetail = useMatch("/products/:productId/product-details");
	const Logo = "TechStore";

	const handleBack = () => {
		if (window.history.state?.idx > 0) {
			navigate(-1);
			return;
		}
		navigate(isProductDetail ? "/products" : "/", { replace: true });
	};

	const openPage = (path) => {
		if (pathname !== path) navigate(path);
	};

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

					<div className="flex items-center min-w-0">
						{showBackButton ? (
							<>
								<button
									type="button" onClick={handleBack}
									className="header-back-button lg:hidden flex shrink-0 items-center justify-center w-11 h-11 text-[var(--color-ink)] cursor-pointer"
									aria-label="Go back"
								>
									<HiChevronLeft aria-hidden="true" />
								</button>

								{pageTitle && (
										<h2 className="nav-page-title truncate lg:hidden font-bold sm:text-lg lg:text-xl">
										{pageTitle}
									</h2>
								)}

								{!pageTitle && (
									<Link to="/" className="brand-lockup lg:hidden" aria-label={Logo}>
										<span className="brand-mark" aria-hidden="true">TS</span>
										<span className="max-[359px]:hidden">{Logo}</span>
									</Link>
								)}

								<div className="hidden lg:flex pl-1 sm:px-3 items-center justify-center min-w-0">
									<Link
										to="/"
									className="brand-lockup"
									>
										<span className="brand-mark" aria-hidden="true">TS</span>{Logo}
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
										<span className="brand-mark" aria-hidden="true">TS</span>{Logo}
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


					<div
						className="header-actions"
						ref={dropdownRef}
					>
						<div className="profile-menu-anchor">
						<button
							type="button"
							className={`header-action profile-trigger ${showDropdown ? "is-open" : ""}`}
							onClick={() => setShowDropdown(!showDropdown)}
							aria-haspopup="true"
							aria-expanded={showDropdown}
							aria-label="User profile menu"
						>
							{isLoggedIn ? (
								<img
									className="w-5 h-5 rounded-full object-cover ring-1 ring-[var(--color-border)]"
									src={userImage}
									alt="avatar"
								/>
							) : (
								<HiOutlineUserCircle className="header-action-icon" aria-hidden="true" />
							)}
							<span className="header-action-label">Profile</span>
							<HiMiniChevronDown
								className={`header-action-chevron sm:block hidden transition-transform duration-200 ${showDropdown ? "rotate-180" : ""}`}
								aria-hidden="true"
							/>
						</button>
						{showDropdown && <Dropdown onClose={() => setShowDropdown(false)} />}
						</div>

						<button type="button" className="header-action" onClick={() => openPage("/wishlist")} aria-label="Go to wishlist">
							<HiOutlineHeart className="header-action-icon" aria-hidden="true" />
							<span className="header-action-label sm:inline hidden">Wishlist</span>
						</button>

						<button type="button" className="header-action" onClick={() => openPage("/checkout/cart")} aria-label="Go to cart">
							<div className="relative inline-flex items-center justify-center">
								<HiOutlineShoppingCart className="header-action-icon" aria-hidden="true" />
								{cartItemsQuantity > 0 && (
									<span className="header-count">
										{cartItemsQuantity}
									</span>
								)}
							</div>
							<span className="header-action-label sm:inline hidden">Cart</span>
						</button>
					</div>
				</nav>
			</header>
		</>
	);
}

export default Navbar;
