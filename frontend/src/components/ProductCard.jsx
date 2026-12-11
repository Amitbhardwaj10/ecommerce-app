import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiHeart } from "react-icons/hi2";
import { formatCurrencyInr } from "../utils/formatCurrency";
import useWishlistToggle from "../hooks/useWishlistToggle";

function ProductCard({ productId, title, brand, color, price, image }) {
	const priceInInr = formatCurrencyInr(price);
	const navigate = useNavigate();
	const { inWishlist, handleToggleWishlist } = useWishlistToggle(productId);

	const navigateToProductDetails = () => {
		navigate(`/products/${productId}/product-details`);
	};

	return (
		<>
			<Link
				key={productId}
				className="product-tile"
			>
				<div className="product-image-wrap">
					<img
						onClick={navigateToProductDetails}
						alt="image not found"
						src={image}
						className="object-cover object-center"
					/>
				</div>

				<div className="product-meta">
					<div className="product-brand line-clamp-1">{brand}</div>

					<h3
						className="product-title line-clamp-2"
						onClick={navigateToProductDetails}
					>
						{title}
					</h3>

					<small className="product-color">{color}</small>

					<p className="product-price">
						{priceInInr}
					</p>
				</div>

				<button
					onClick={handleToggleWishlist}
					className="product-heart"
				>
					{inWishlist ? (
						<HiHeart className="w-4 h-4 text-rose-500" />
					) : (
						<HiHeart className="w-4 h-4 hover:text-rose-500 text-gray-300" />
					)}
				</button>
			</Link>
		</>
	);
}

export default ProductCard;
