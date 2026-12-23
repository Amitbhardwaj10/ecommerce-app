import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { HiHeart, HiTrash, HiOutlineHeart, HiOutlineTrash, HiMinus, HiPlus } from "react-icons/hi2";
import { formatCurrencyInr } from "../utils/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import { quantityChange, removeFromCart, updateCartItemQuantity } from "../store/features/cart/cartSlice";
import useWishlistActions from "../hooks/useWishlistActions";
import { showToast } from "../store/features/toast/toastSlice";
import { useGearImageFallback } from "../utils/gearImages";

function CartItem({ item }) {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const items = useSelector((state) => state.cart.cartItems);
	const { handleWishlistClick } = useWishlistActions(item.productId);
	const inrPrice = formatCurrencyInr(item.price * item.quantity);

	const debouncedUpdate = useRef((() => {
		let timeoutId;
		return (cartItemId, quantity, oldQuantity) => {
			clearTimeout(timeoutId);
			timeoutId = setTimeout(() => {
				dispatch(updateCartItemQuantity({ cartItemId, quantity, oldQuantity }));
			}, 500);
		};
	})()).current;

	const handleQuantityChange = (newQuantity) => {
		const oldQuantity = items.find((current) => current.id === item.id)?.quantity;
		dispatch(quantityChange({ id: item.id, quantity: newQuantity }));
		debouncedUpdate(item.id, newQuantity, oldQuantity);
	};

	const handleRemove = () => {
		dispatch(removeFromCart({ cartItemId: item.id }))
			.unwrap()
			.then((response) => dispatch(showToast({ message: response.message, type: "success" })))
			.catch((error) => dispatch(showToast({ message: error, type: "error" })));
	};

	const handleMoveToWishlist = () => {
		handleWishlistClick().then((saved) => {
			if (saved) dispatch(removeFromCart({ cartItemId: item.id }));
		});
	};
	const openProduct = () => navigate(`/products/${item.productId}/product-details`);

	return (
		<article className="basket-row">
			<button type="button" className="cart-item-image-button" onClick={openProduct} aria-label={`View ${item.productTitle}`}>
				<img src={item.image} onError={(event) => useGearImageFallback(event, item.productTitle)} alt={item.productTitle} />
			</button>
			<div className="basket-info">
				<button type="button" className="cart-item-title" onClick={openProduct}>{item.productTitle}</button>
				<span className={`cart-stock-status ${item.stockStatus ? "is-in-stock" : "is-out-of-stock"}`}>
					<span aria-hidden="true" />{item.stockStatus ? "In stock" : "Out of stock"}
				</span>
				{item.quantity > 1 && <span className="unit-cost">{formatCurrencyInr(item.price)} each</span>}
			</div>
			<strong className="line-total">{inrPrice}</strong>
			<div className="cart-item-actions">
				<button type="button" onClick={handleMoveToWishlist} aria-label={`Save ${item.productTitle} for later`} title="Save for later"><HiOutlineHeart aria-hidden="true" /><HiHeart aria-hidden="true" /></button>
				<button type="button" className="cart-remove-button" onClick={handleRemove} aria-label={`Remove ${item.productTitle} from cart`} title="Remove"><HiOutlineTrash aria-hidden="true" /><HiTrash aria-hidden="true" /></button>
			</div>
			<div className="quantity-control" role="group" aria-label={`Quantity for ${item.productTitle}`}>
				<button type="button" aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => handleQuantityChange(Math.max(1, item.quantity - 1))}><HiMinus aria-hidden="true" /></button>
				<span aria-live="polite">{item.quantity}</span>
				<button type="button" aria-label="Increase quantity" onClick={() => handleQuantityChange(item.quantity + 1)}><HiPlus aria-hidden="true" /></button>
			</div>
		</article>
	);
}

export default CartItem;
