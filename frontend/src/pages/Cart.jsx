import React, { useRef } from "react";
import CartItem from "../components/CartItem";
import cartImage from "../assets/cart.jpg";
import { Link } from "react-router-dom";
import { formatCurrencyInr } from "../utils/formatCurrency";
import { useSelector } from "react-redux";

function Cart() {
	const items = useSelector((state) => state.cart.cartItems);
	const orderRef = useRef();

	const subtotal = items.reduce(
		(sum, item) => sum + item.quantity * item.price,
		0
	);
	const discount = subtotal * 0.2;
	const delivery = 0;
	const tax = 14;
	const total = subtotal - discount + delivery + tax;

	const inrDiscount = formatCurrencyInr(discount);
	const inrDelivery = formatCurrencyInr(delivery);
	const inrTax = formatCurrencyInr(tax);
	const inrTotal = formatCurrencyInr(total);
	const inrSubtotal = formatCurrencyInr(subtotal);

	const handleScroll = () => {
		orderRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
	};

	return (
		<div className="page-wrap">
			<div className="eyebrow">Your selection</div>
			<div className="mb-8"><h1 className="page-heading">Shopping bag</h1><p className="page-lede">A few good choices, all in one place.</p></div>
			<div className="cart-layout">
				{/* Cart Items */}
				<div
					className={`cart-list surface-panel h-full w-full ${
						items.length === 0 && "grid place-items-center"
					} bg-white shadow rounded-sm p-2 md:px-6 py-3`}
				>
					<div>
						{items.length === 0 ? (
							<div className="empty-state">
								<img className="w-64 md:w-72 mx-auto" src={cartImage} alt="" />
								<p className="text-gray-600 text-lg md:text-xl mt-5">
									Your cart is empty.
								</p>
								<Link to="/" className="text-sky-600 hover:text-sky-700 ">
									Continue Shopping
								</Link>
							</div>
						) : (
							items.map((item) => <CartItem key={item.id} item={item} />)
						)}
					</div>
				</div>

				{/* Cart Summary */}
				<div
					className={`cart-summary surface-panel ${
						items.length === 0 && "hidden"
					} flex flex-col gap-1 md:gap-3 bg-white rounded-sm w-full lg:w-96 mb-16 p-6 max-h-fit`}
					ref={orderRef}
				>
					<div className="flex  items-center gap-x-1 pt-1 font-[600] text-neutral-500">
						<h3 className="text-[1.1rem]">PRICE DETAILS</h3>
						<span>{`(${items.length} items)`}</span>
					</div>

					<div className="flex justify-between">
						<span>Subtotal </span>
						<span>{inrSubtotal}</span>
					</div>

					<div className="flex justify-between">
						<span>
							Discount <span className="text-xs text-gray-400">(20%)</span>
						</span>
						<span className="text-green-600">- {inrDiscount}</span>
					</div>

					<div className="flex justify-between">
						<span>Delivery</span>
						<span className="text-gray-500">
							{delivery === 0 ? "Free" : `${inrDelivery}`}
						</span>
					</div>

					<div className="flex justify-between">
						<span>Tax</span>
						<span>+ {inrTax}</span>
					</div>

					<div className="border-t mt-2"></div>

					<div className="flex justify-between text-lg font-bold text-gray-800">
						<span>Total Amount</span>
						<span>{inrTotal}</span>
					</div>

					<div className="w-full grid grid-cols-2 lg:grid-cols-1 shadow-[0_-2px_6px_0_rgba(0,0,0,0.16)] lg:shadow-none bg-white px-4 lg:px-0 py-2 fixed bottom-0 left-0 lg:static">
						<div className="visible lg:hidden">
							<span className="font-semibold">{inrTotal}</span>
							<Link
								className="text-sky-600 font-medium text-sm scroll-smooth block hover:text-sky-600"
								onClick={handleScroll}
							>
								View details
							</Link>
						</div>

						<button
							className="px-6 py-2 font-semibold rounded-sm bg-[#003049] text-white shadow md:shadow-non hover:bg-[#002030] transition"
							disabled={items.length === 0}
						>
							Place order
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Cart;
