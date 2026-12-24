import "./Sidebar.css";
import { useEffect, useRef } from "react";
import {
  LuArrowUpRight, LuChevronRight, LuHeart, LuShoppingBag, LuPackage, LuMessageCircleMore,
  LuMonitor, LuLaptop, LuSmartphone, LuTablet, LuCamera, LuCpu, LuSpeaker, LuHeadphones,
  LuChevronDown, LuLogOut, LuWatch, LuCable, LuX, LuLayoutGrid,
} from "react-icons/lu";
import { Link, useNavigate } from "react-router-dom";
import useSignOut from "../hooks/useSignOut";
import useCategories from "../hooks/useCategories";
import userImage from "../assets/user.png";
import { useDispatch, useSelector } from "react-redux";
import { clearFilters, setCategory } from "../store/features/filters/filterSlice";

function EarbudsIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 10a3.5 3.5 0 1 1 4-3.5V19a2 2 0 0 1-4 0Z M19 10a3.5 3.5 0 1 0-4-3.5V19a2 2 0 0 0 4 0Z" />
      <path d="M5 7h1m12 0h1" />
    </svg>
  );
}

const categoryIcons = {
  desktops: LuMonitor, laptops: LuLaptop, smartphones: LuSmartphone, tablets: LuTablet,
  cameras: LuCamera, "computer components": LuCpu, speakers: LuSpeaker,
  headphones: LuHeadphones, earbuds: EarbudsIcon, wearables: LuWatch, accessories: LuCable,
};

export default function Sidebar({ isVisible, setIsVisible }) {
  const drawer = useRef(null);
  const { categories } = useCategories();
  const { isLoggedIn, user } = useSelector(state => state.auth);
  const cartCount = useSelector(state => state.cart.cartItems.length);
  const savedCount = useSelector(state => state.wishlist.wishlistItems.length);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isVisible) return;
    const panel = drawer.current;
    panel.showModal();
    document.body.classList.add("overflow-hidden");
    return () => {
      panel.close();
      document.body.classList.remove("overflow-hidden");
    };
  }, [isVisible]);

  const closeMenu = () => setIsVisible(false);
  const signOut = useSignOut(closeMenu);
  const browse = (category) => {
    dispatch(category ? setCategory([category]) : clearFilters());
    navigate("/products");
    closeMenu();
  };

  return (
    <dialog ref={drawer} className="store-drawer" aria-label="Store navigation"
      onCancel={closeMenu} onClick={event => { if (event.target === event.currentTarget) closeMenu(); }}>
      <div className="drawer-body">
        <header className="drawer-header">
          <Link to="/" onClick={closeMenu}>
            <span className="sidebar-brand-mark" aria-hidden="true">TS</span>TechStore
          </Link>
          <button type="button" onClick={closeMenu} aria-label="Close navigation menu"><LuX /></button>
        </header>
        <nav aria-label="Shop navigation">
          <div className="drawer-shortcuts">
            {[
              { to: "/checkout/cart", label: "Cart", icon: <LuShoppingBag aria-hidden="true" />, count: cartCount },
              { to: "/wishlist", label: "Wishlist", icon: <LuHeart aria-hidden="true" />, count: savedCount },
              { to: "/orders", label: "My Orders", icon: <LuPackage aria-hidden="true" /> },
              { to: "/contact", label: "Contact Us", icon: <LuMessageCircleMore aria-hidden="true" /> },
            ].map(({ to, label, icon, count }) => (
              <Link key={to} to={to} onClick={closeMenu}>
                <span className="drawer-symbol">
                  {icon}
                  {count > 0 && <small>{count}</small>}
                </span>
                {label}
              </Link>
            ))}
          </div>
          <div className="drawer-title">
            <h2>Categories</h2>
            <button type="button" onClick={() => browse()}>Shop all <LuArrowUpRight /></button>
          </div>
          <ul>
            {categories.map(item => {
              const name = item.category || item.name;
              const Icon = categoryIcons[name?.trim().toLowerCase()] || LuLayoutGrid;
              return (
                <li key={item.id ?? name}>
                  <button type="button" onClick={() => browse(name)}>
                    <Icon aria-hidden="true" />{name}<LuChevronRight aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <footer className="drawer-account">
          {isLoggedIn ? (
            <details className="drawer-profile" key={String(isVisible)}>
              <summary>
                <img src={userImage} alt="" />
                <span>
                  <strong>Hello, {user?.fullname?.split(" ")[0] || user?.username || "there"}</strong>
                  <small>My account</small>
                </span>
                <LuChevronDown aria-hidden="true" />
              </summary>
              <div className="drawer-profile-panel">
                {user?.username && <small>@{user.username}</small>}
                <Link to="/orders" onClick={closeMenu}><LuPackage aria-hidden="true" />My Orders</Link>
                <Link to="/contact" onClick={closeMenu}><LuMessageCircleMore aria-hidden="true" />Contact Us</Link>
                <button type="button" onClick={signOut}><LuLogOut aria-hidden="true" />Sign out</button>
              </div>
            </details>
          ) : (
            <>
              <Link to="/auth/login" onClick={closeMenu}>Sign in</Link>
              <Link to="/auth/signup" onClick={closeMenu}>Create account <LuArrowUpRight /></Link>
            </>
          )}
        </footer>
      </div>
    </dialog>
  );
}
