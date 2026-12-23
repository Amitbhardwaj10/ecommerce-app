import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToWishlist } from "../store/features/wishlist/wishlistSlice";
import { showToast } from "../store/features/toast/toastSlice";

export default function useWishlistActions(productId) {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const { isLoggedIn } = useSelector((state) => state.auth);
	const userId = useSelector((state) => state.auth.user?.id);
	const { wishlistItems } = useSelector((state) => state.wishlist);
	const inWishlist = wishlistItems.some((item) => item.productId == productId);

	const handleWishlistClick = () => {
		if (!isLoggedIn) {
			navigate("/auth/login");
			return Promise.resolve(false);
		}

		if (inWishlist) return Promise.resolve(true);

		return dispatch(addToWishlist({ userId, productId }))
				.unwrap()
				.then(() => {
					dispatch(
						showToast({ message: "Item added to wishlist", type: "success" })
					);
					return true;
				})
				.catch((err) => {
					dispatch(showToast({ message: err, type: "error" }));
					return false;
				});
	};

	return { inWishlist, handleWishlistClick };
}
