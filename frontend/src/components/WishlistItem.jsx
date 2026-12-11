import React from "react";
import { HiXMark } from "react-icons/hi2";
import { formatCurrencyInr } from "../utils/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../store/features/wishlist/wishlistSlice";
import { addToCart } from "../store/features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import { showToast } from "../store/features/toast/toastSlice";

function WishlistItem({ item }) {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const userId = useSelector((state) => state.auth.user?.id);
	const priceInInr = formatCurrencyInr(item.price);

	const navigateToProductDetails = () => {
		navigate(`/products/${item.productId}/product-details`);
	};

	const handleRemove = () => {
		dispatch(removeFromWishlist({ itemId: item.id }))
			.unwrap()
			.then((res) => {
				dispatch(
					showToast({
						message: res.message,
						type: "success",
					})
				);
			})
			.catch((err) => {
				dispatch(showToast({ message: err, type: "error" }));
			});
	};

	return (
		<>
			<div className="product-tile cursor-pointer">
				<HiXMark
					onClick={handleRemove}
					className="product-heart"
				/>
				<img
					alt="image not found"
					src={item.image}
				className="w-full aspect-square rounded-[15px] object-cover object-center mix-blend-multiply bg-[var(--color-secondary)]"
					onClick={navigateToProductDetails}
				/>
			<div className="product-meta">
			<h3
				className="product-title line-clamp-2"
					onClick={navigateToProductDetails}
				>
					{item.productTitle}
				</h3>
				<p className="mt-1 text-sm md:text-lg font-medium text-gray-900 px-3">
					{priceInInr}
			</p>
			</div>
				<button
					className="button-outline w-full mt-3"
					onClick={() => {
						dispatch(addToCart({ userId, productId: item.productId }));
						dispatch(removeFromWishlist({ itemId: item.id }));
					}}
				>
					MOVE TO CART
				</button>
			</div>
		</>
	);
}

export default WishlistItem;
