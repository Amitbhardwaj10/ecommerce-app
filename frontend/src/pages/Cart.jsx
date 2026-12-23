import React from "react";
import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import cartImage from "../assets/empty-cart.svg";
import CartItem from "../components/CartItem";
import { formatCurrencyInr } from "../utils/formatCurrency";
import { useSelector } from "react-redux";

function Cart() {
	const items = useSelector((state) => state.cart.cartItems);
	const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
	const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

	if (!items.length) {
		return (
			<main className="page-wrap commerce-page empty-cart">
				<div className="cart-invitation">
					<img src={cartImage} alt="" width="300" height="200" />
					<div>
						<h1 className="page-heading">Your cart is empty</h1>
						<p>Find your next keyboard, headphones or desk accessory.</p>
						<Link to="/products" className="button-primary commerce-empty-action">Browse gear <HiArrowRight aria-hidden="true" /></Link>
					</div>
				</div>
			</main>
		);
	}

	return (
		<main className="page-wrap commerce-page cart-page">
			<header className="basket-heading">
				<h1>Shopping cart</h1>
				<span>{totalQuantity} {totalQuantity === 1 ? "item" : "items"}</span>
				<Link to="/products">Continue shopping <HiArrowRight aria-hidden="true" /></Link>
			</header>
			<div className="basket-layout">
				<section aria-label="Items in your cart">
					{items.map(item => <CartItem key={item.id} item={item} />)}
				</section>
				<aside className="basket-total" aria-labelledby="summary-title">
					<h2 id="summary-title">Order summary</h2>
					<div>Subtotal<strong>{formatCurrencyInr(subtotal)}</strong></div>
					<div>Delivery<strong>Free</strong></div>
					<div>Total<strong>{formatCurrencyInr(subtotal)}</strong></div>
					<button type="button" className="button-primary">Checkout</button>
				</aside>
			</div>
		</main>
	);
}

export default Cart;
