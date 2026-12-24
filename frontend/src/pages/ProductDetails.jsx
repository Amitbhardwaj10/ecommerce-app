import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { HiArrowLeft, HiHeart, HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi2";
import { api } from "../api/api";
import { formatCurrencyInr } from "../utils/formatCurrency";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/features/cart/cartSlice";
import useWishlistActions from "../hooks/useWishlistActions";
import { getGearImage, useGearImageFallback } from "../utils/gearImages";

function ProductDetails() {
	const { productId: productIdParam } = useParams();
	const productId = Number(productIdParam);
	const [result, setResult] = useState(null);
	const [retry, setRetry] = useState(0);
	const current = result?.productId === productIdParam && result.retry === retry ? result : null;
	const product = current?.product;
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const userId = useSelector((state) => state.auth.user?.id);
	const { isLoggedIn } = useSelector((state) => state.auth);
	const cartItems = useSelector((state) => state.cart.cartItems);
	const { inWishlist, handleWishlistClick } = useWishlistActions(productId);
	const inCart = cartItems.some((item) => item.productId == productId);
	const categoryName = product?.categoryName || product?.category?.name || (typeof product?.category === "string" ? product.category : "");

	useEffect(() => {
		const controller = new AbortController();
		const request = { productId: productIdParam, retry };
		api.get(`/products/${productId}`, { signal: controller.signal })
			.then(({ data }) => {
				if (!data?.title || !Number.isFinite(data.price)) throw new Error("Invalid product response");
				if (!controller.signal.aborted) setResult({ ...request, product: data });
			})
			.catch(error => {
				if (!controller.signal.aborted) setResult({ ...request, notFound: error.response?.status === 404 });
			});
		return () => controller.abort();
	}, [productId, productIdParam, retry]);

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

	return (
		<main className="page-wrap product-detail-wrap">
			<button type="button" className="product-detail-back" onClick={() => navigate("/products")}>
				<HiArrowLeft aria-hidden="true" /> Back to products
			</button>
			{!current ? (
				<div className="product-detail-grid" role="status">
					<span className="sr-only">Loading product details</span>
					<div className="product-detail-visual" aria-hidden="true" />
					<div className="catalog-skeleton product-detail-skeleton" aria-hidden="true">
						<span /><span /><span />
					</div>
				</div>
			) : !product ? (
				<div className="empty-state" role="status">
					<h1>{current.notFound ? "Product not found" : "Couldn’t load product details"}</h1>
					{!current.notFound && <button type="button" className="button-primary mt-4" onClick={() => setRetry(value => value + 1)}>Try again</button>}
				</div>
			) : (
				<div className="product-detail-grid">
					<div className="product-detail-visual">
						<img
							key={product.productId}
							src={product.image || getGearImage(`${categoryName} ${product.title}`)}
							onError={(event) => useGearImageFallback(event, `${categoryName} ${product.title || ""}`)}
							alt={product.title || "Product image"}
							className="product-detail-image"
						/>
					</div>

					<section className="product-detail-info" aria-label="Product information">
						{product.brand && <div className="eyebrow product-detail-brand">{product.brand}</div>}
						<h1 className="page-heading">{product.title}</h1>
						<div className="product-detail-price-row">
							<span className="product-detail-price">{formatCurrencyInr(product.price)}</span>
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
			)}
		</main>
	);
}

export default ProductDetails;
