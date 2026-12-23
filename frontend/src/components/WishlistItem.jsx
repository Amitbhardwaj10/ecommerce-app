import { HiArrowRight, HiOutlineShoppingBag, HiXMark } from "react-icons/hi2";
import { formatCurrencyInr } from "../utils/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../store/features/wishlist/wishlistSlice";
import { addToCart } from "../store/features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import { showToast } from "../store/features/toast/toastSlice";
import { useGearImageFallback } from "../utils/gearImages";

function WishlistItem({ item }) {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const userId = useSelector((state) => state.auth.user?.id);
	const priceInInr = formatCurrencyInr(item.price);

	const navigateToProductDetails = () => navigate(`/products/${item.productId}/product-details`);

	const handleRemove = () => {
		dispatch(removeFromWishlist({ itemId: item.id }))
			.unwrap()
			.then((response) => dispatch(showToast({ message: response.message, type: "success" })))
			.catch((error) => dispatch(showToast({ message: error, type: "error" })));
	};

	const handleMoveToCart = async () => {
		try {
			await dispatch(addToCart({ userId, productId: item.productId })).unwrap();
			await dispatch(removeFromWishlist({ itemId: item.id })).unwrap();
		} catch (error) {
			dispatch(showToast({ message: error, type: "error" }));
		}
	};

	return (
		<article className="wishlist-card surface-panel">
			<div className="wishlist-card-image-wrap">
				<button type="button" className="wishlist-remove-button" onClick={handleRemove} aria-label={`Remove ${item.productTitle} from wishlist`}>
					<HiXMark aria-hidden="true" />
				</button>
				<img src={item.image} onError={(event) => useGearImageFallback(event, item.productTitle)} alt={item.productTitle} onClick={navigateToProductDetails} />
			</div>
			<div className="wishlist-card-content">
				<button type="button" className="wishlist-card-title" onClick={navigateToProductDetails}>{item.productTitle}</button>
				<div className="wishlist-card-bottom">
					<strong>{priceInInr}</strong>
					<button type="button" className="wishlist-move-button" onClick={handleMoveToCart}>
						<HiOutlineShoppingBag aria-hidden="true" /><span>Move to cart</span><HiArrowRight className="wishlist-move-arrow" aria-hidden="true" />
					</button>
				</div>
			</div>
		</article>
	);
}

export default WishlistItem;
