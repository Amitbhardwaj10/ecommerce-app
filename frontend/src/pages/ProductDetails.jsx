import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HiArrowLeft, HiHeart, HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi2";
import { api } from "../api/api";
import { formatCurrencyInr } from "../utils/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/features/cart/cartSlice";
import useWishlistActions from "../hooks/useWishlistActions";
import { startLoading, stopLoading } from "../store/features/loading/loadingSlice";
import { useGearImageFallback } from "../utils/gearImages";

function ProductDetails() {
	const { productId: productIdParam } = useParams();
	const productId = Number(productIdParam);
	const [product, setProduct] = useState({});
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const userId = useSelector((state) => state.auth.user?.id);
	const { isLoggedIn } = useSelector((state) => state.auth);
	const cartItems = useSelector((state) => state.cart.cartItems);
	const { inWishlist, handleWishlistClick } = useWishlistActions(productId);
	const inCart = cartItems.some((item) => item.productId == productId);
	const categoryName = product.category?.category || product.category?.name || (typeof product.category === "string" ? product.category : "");

	useEffect(() => {
		const fetchProduct = async () => {
			dispatch(startLoading());
			try {
				const response = await api.get(`/products/${productId}`);
				setProduct(response.data || {});
			} catch (error) {
				console.error("Error fetching product details:", error);
				setProduct({});
			} finally {
				dispatch(stopLoading());
			}
		};

		fetchProduct();
	}, [productId, dispatch]);

	function handleAddToCart() {
		if (!isLoggedIn) {
			navigate("/auth/login");
			return;
		}

		if (!inCart) {
			dispatch(addToCart({ userId, productId }));
		} else {
			navigate("/checkout/cart");
		}
	}

	const priceInInr = formatCurrencyInr(product.price);

	return (
		<main className="page-wrap product-detail-wrap">
			<button type="button" className="product-detail-back" onClick={() => navigate("/products")}>
				<HiArrowLeft aria-hidden="true" /> Back to products
			</button>
			<div className="product-detail-grid">
				<div className="product-detail-visual">
					<img
						src={product.image}
						onError={(event) => useGearImageFallback(event, `${categoryName} ${product.title || ""}`)}
						alt={product.title || "Product image"}
						className="product-detail-image"
					/>
				</div>

				<section className="product-detail-info" aria-label="Product information">
					{product.brand && <div className="eyebrow product-detail-brand">{product.brand}</div>}
					<h1 className="page-heading">{product.title}</h1>
					<div className="product-detail-price-row">
						<span className="product-detail-price">{priceInInr}</span>
					</div>

					<div className="product-detail-description">
						<h2>Description</h2>
						<p>{product.description || "Details for this product are not available yet."}</p>
					</div>

					<dl className="product-detail-specs">
						<div>
							<dt>Availability</dt>
							<dd className={`product-stock-status ${product.inStock ? "is-in-stock" : "is-out-of-stock"}`}>
								{product.inStock ? "In stock" : "Out of stock"}
							</dd>
						</div>
						{product.color && <div><dt>Color</dt><dd>{product.color}</dd></div>}
						{categoryName && <div><dt>Category</dt><dd>{categoryName}</dd></div>}
					</dl>

					<div className="product-detail-actions">
						<button
							type="button"
							className="button-primary product-detail-cart-button"
							onClick={handleAddToCart}
							disabled={!product.inStock}
						>
							<HiOutlineShoppingCart aria-hidden="true" />
							{!product.inStock ? "Out of stock" : inCart ? "Go to cart" : "Add to cart"}
						</button>
						<button
							type="button"
							className={`button-outline product-detail-wishlist ${inWishlist ? "is-active" : ""}`}
							onClick={handleWishlistClick}
							aria-pressed={inWishlist}
						>
							{inWishlist ? <HiHeart aria-hidden="true" /> : <HiOutlineHeart aria-hidden="true" />}
							{inWishlist ? "Wishlisted" : "Wishlist"}
						</button>
					</div>
				</section>
			</div>
		</main>
	);
}

export default ProductDetails;
