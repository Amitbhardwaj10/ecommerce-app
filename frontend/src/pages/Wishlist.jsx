import React from "react";
import { useSelector } from "react-redux";
import WishlistItem from "../components/WishlistItem";
import wishlistImage from "../assets/wishlist.jpg";
import { useNavigate } from "react-router-dom";

function Wishlist() {
	const navigate = useNavigate();
	const { wishlistItems } = useSelector((state) => state.wishlist);

	return (
		<div className="page-wrap min-h-screen">
			{wishlistItems.length > 0 && (
				<div>
					<div className="eyebrow">Saved for later</div>
					<h1 className="page-heading">Your wishlist</h1>
					<span className="page-lede">{`${wishlistItems.length} ${
						wishlistItems.length > 1 ? "items" : "item"
					}`}</span>
				</div>
			)}

			<div className="product-grid my-8">
				{wishlistItems.map((item) => (
					<WishlistItem key={item.id} item={item} />
				))}
			</div>
			<div>
				{wishlistItems.length === 0 && (
					<div className="empty-state">
						<h2>Your wishlist is waiting.</h2>
						<p className="text-gray-400 text-sm sm:text-base my-5 mx-auto max-w-96 text-balance">
							Add items that you like to your wishlist. Review them anytime and
							easily move them to the cart.
						</p>
						<img className="w-52 md:w-64 mx-auto" src={wishlistImage} alt="" />
						<button
							className="text-sky-700 hover:text-sky-800 sm:text-lg border border-sky-700 px-7 py-3 mt-2 font-semibold text-center"
							onClick={() => navigate("/")}
						>
							CONTINUE SHOPPING
						</button>
					</div>
				)}
			</div>
		</div>
	);
}

export default Wishlist;
