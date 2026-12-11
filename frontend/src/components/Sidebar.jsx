import { useEffect, useState } from "react";
import {
	HiOutlineUsers,
	HiXMark,
	HiOutlineShoppingBag,
	HiOutlineHeart,
	HiOutlineClipboardDocumentList,
	HiOutlinePhone,
	HiChevronRight,
} from "react-icons/hi2";
import { Link, useNavigate } from "react-router-dom";
import useCategories from "../hooks/useCategories";
import userImage from "../assets/user.png";
import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../store/features/filters/filterSlice";

function Sidebar({ isVisible, setIsVisible }) {
	const [translate, setTranslate] = useState("-translate-x-full");
	const { categories } = useCategories();
	const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
	const user = useSelector((state) => state.auth.user);
	const { cartItems } = useSelector((state) => state.cart);
	const { wishlistItems } = useSelector((state) => state.wishlist);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	useEffect(() => {
		if (isVisible) {
			document.body.classList.add("overflow-hidden");
			setTranslate("translate-x-0");
		} else {
			document.body.classList.remove("overflow-hidden");
			setTranslate("-translate-x-full");
		}
		return () => document.body.classList.remove("overflow-hidden");
	}, [isVisible]);

	const closeMenu = () => setIsVisible(false);
	const openCategory = (category) => {
		dispatch(setCategory([category]));
		navigate("/products");
		closeMenu();
	};
	const openPage = (path) => {
		navigate(path);
		closeMenu();
	};

	return (
		<>
			<aside
				className={`shop-sidebar side-bar fixed inset-y-0 left-0 z-50 flex h-screen w-[min(390px,90vw)] flex-col overflow-y-auto transition-transform duration-300 ${translate}`}
				aria-label="Store navigation"
				aria-hidden={!isVisible}
				inert={!isVisible}
			>
				<header className="sidebar-header">
					<Link to="/" className="sidebar-brand" onClick={closeMenu}>
						<span className="sidebar-brand-mark">T</span>
						<span><strong>TechStore</strong><small>Find your next favorite</small></span>
					</Link>
					<button type="button" className="sidebar-close" onClick={closeMenu} aria-label="Close navigation menu">
						<HiXMark aria-hidden="true" />
					</button>
				</header>

				<div className="sidebar-scroll-content">
					{isLoggedIn ? (
						<div className="sidebar-account">
							<img src={userImage} alt="" />
							<div><span className="sidebar-overline">YOUR ACCOUNT</span><strong>Hello, {user?.fullname?.split(" ")[0] || user?.username || "there"}</strong><small>Welcome back to TechStore</small></div>
						</div>
					) : (
						<section className="sidebar-welcome">
							<div className="sidebar-welcome-icon"><HiOutlineUsers aria-hidden="true" /></div>
							<div className="sidebar-welcome-copy"><span className="sidebar-overline">WELCOME TO TECHSTORE</span><strong>Your next favorite starts here.</strong></div>
							<div className="sidebar-auth-actions">
								<Link to="/auth/login" onClick={closeMenu}>Log in</Link>
								<Link to="/auth/signup" onClick={closeMenu}>Create account <HiChevronRight aria-hidden="true" /></Link>
							</div>
						</section>
					)}

					<nav className="sidebar-nav" aria-label="Shop navigation">
						<section className="sidebar-section">
							<div className="sidebar-section-heading"><span className="sidebar-overline">START BROWSING</span><span className="sidebar-section-count">{categories.length} collections</span></div>
							<h2>Shop by category</h2>
							<ul className="sidebar-category-list">
								{categories.map((item) => {
									const categoryName = item.category || item.name;
									return <li key={item.id ?? categoryName}><button type="button" onClick={() => openCategory(categoryName)}><span>{categoryName}</span><HiChevronRight aria-hidden="true" /></button></li>;
								})}
							</ul>
						</section>

						<section className="sidebar-section sidebar-shortcuts">
							<span className="sidebar-overline">YOUR SHORTCUTS</span>
							<ul>
								<li><button type="button" onClick={() => openPage("/checkout/cart")}><span className="sidebar-link-icon"><HiOutlineShoppingBag aria-hidden="true" /></span><span className="sidebar-link-label">Your cart</span><span className="sidebar-badge">{cartItems.length}</span></button></li>
								<li><button type="button" onClick={() => openPage("/wishlist")}><span className="sidebar-link-icon"><HiOutlineHeart aria-hidden="true" /></span><span className="sidebar-link-label">Wishlist</span><span className="sidebar-badge">{wishlistItems.length}</span></button></li>
								<li><button type="button" onClick={() => openPage("/orders")}><span className="sidebar-link-icon"><HiOutlineClipboardDocumentList aria-hidden="true" /></span><span className="sidebar-link-label">My orders</span><HiChevronRight className="sidebar-link-chevron" aria-hidden="true" /></button></li>
								<li><button type="button" onClick={() => openPage("/contact")}><span className="sidebar-link-icon"><HiOutlinePhone aria-hidden="true" /></span><span className="sidebar-link-label">Contact us</span><HiChevronRight className="sidebar-link-chevron" aria-hidden="true" /></button></li>
							</ul>
						</section>
					</nav>
				</div>

				<footer className="sidebar-footer"><span>Thoughtful finds, everyday essentials.</span><Link to="/" onClick={closeMenu}>Back to home <HiChevronRight aria-hidden="true" /></Link></footer>
			</aside>

			{isVisible && <button type="button" className="sidebar-overlay" aria-label="Close navigation menu" onClick={closeMenu} />}
		</>
	);
}

export default Sidebar;