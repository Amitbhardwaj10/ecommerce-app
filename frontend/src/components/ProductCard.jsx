import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiHeart, HiOutlineHeart } from "react-icons/hi2";
import { formatCurrencyInr } from "../utils/formatCurrency";
import useWishlistToggle from "../hooks/useWishlistToggle";
import { useGearImageFallback } from "../utils/gearImages";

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
						onError={(event) => useGearImageFallback(event, `${brand} ${title}`)}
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
					type="button"
					onClick={handleToggleWishlist}
					className="product-heart"
					aria-label={inWishlist ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
					aria-pressed={inWishlist}
				>
					<HiOutlineHeart className="product-heart-outline w-[16px] h-[16px]" />
					<HiHeart className="product-heart-filled w-[16px] h-[16px]" aria-hidden="true" />
				</button>
			</Link>
		</>
	);
}

export default ProductCard;
