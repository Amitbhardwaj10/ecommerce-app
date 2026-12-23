import React from "react";
import { useSelector } from "react-redux";
import letter from "../assets/wishlist-letter.svg";
import WishlistItem from "../components/WishlistItem";
import { Link } from "react-router-dom";
import { HiArrowRight, HiOutlineHeart } from "react-icons/hi2";

function Wishlist() {
	const { wishlistItems } = useSelector((state) => state.wishlist);

	if (!wishlistItems.length) {
		return (
			<main className="page-wrap commerce-page empty-wishlist">
				<img src={letter} alt="" width="280" height="210" />
				<h1 className="page-heading">Your wishlist is empty</h1>
				<p>Tap the heart on any product to save it here for later.</p>
				<Link to="/products" className="button-outline commerce-empty-action">Browse products <HiArrowRight aria-hidden="true" /></Link>
			</main>
		);
	}

	return (
		<main className="page-wrap commerce-page wishlist-page">
			<header className="wishlist-heading">
				<HiOutlineHeart aria-hidden="true" />
				<h1 className="page-heading">Your wishlist</h1>
				<p className="wishlist-count" aria-live="polite">
					{wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"}
				</p>
			</header>
			<div className="wishlist-grid">
				{wishlistItems.map((item) => <WishlistItem key={item.id} item={item} />)}
			</div>
		</main>
	);
}

export default Wishlist;
