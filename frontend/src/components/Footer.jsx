import React from "react";
import useCategories from "../hooks/useCategories";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCategory } from "../store/features/filters/filterSlice";

function Footer() {
	const { categories } = useCategories();
	const navigate = useNavigate();
	const dispatch = useDispatch();

	return (
		<footer className="shop-footer">
			<div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

				<div>
					<h2 className="text-xl sm:text-2xl font-bold mb-2.5">
						TechStore
					</h2>
					<p className="text-xs leading-relaxed">
						Your one-stop shop for peripherals, computer components, and the
						latest gadgets.
					</p>
				</div>


				<div>
					<h3 className="text-xs sm:text-sm font-semibold mb-2.5">
						Categories
					</h3>
					<ul className="text-xs">
						{categories?.slice(0, 5).map((cat, idx) => {
							const categoryName = cat.category || cat.name;
							if (!categoryName) return null;
							return (
								<li key={cat.id ?? categoryName ?? idx}>
									<button
										type="button"
										className="footer-category-link text-left w-full"
										onClick={() => {
											dispatch(setCategory([categoryName]));
											navigate("/products");
										}}
									>
										{categoryName}
									</button>
								</li>
							);
						})}
					</ul>
				</div>


				<div>
					<h3 className="text-xs sm:text-sm font-semibold mb-2.5">
						Support
					</h3>
					<ul className="text-xs">
						<li>
							<a href="#" className="hover:text-[var(--color-primary-hover)] transition-colors">
								Help Center
							</a>
						</li>
						<li>
							<a href="#" className="hover:text-[var(--color-primary-hover)] transition-colors">
								Warranty
							</a>
						</li>
						<li>
							<a href="#" className="hover:text-[var(--color-primary-hover)] transition-colors">
								Returns
							</a>
						</li>
						<li>
							<a href="#" className="hover:text-[var(--color-primary-hover)] transition-colors">
								Shipping Info
							</a>
						</li>
						<li>
							<Link to="/orders">My Orders</Link>
						</li>
						<li>
							<Link to="/contact">Contact Us</Link>
						</li>
					</ul>
				</div>


				<div>
					<h3 className="text-xs sm:text-sm font-semibold mb-2.5">
						Follow Us
					</h3>
					<div className="flex space-x-4 text-xs">
						<a
							href="https://www.linkedin.com/in/amitbhardwaj0/"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-[var(--color-primary-hover)] transition-colors"
						>
							LinkedIn
						</a>
						<a
							href="https://x.com/Amit_bhardwaj0"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-[var(--color-primary-hover)] transition-colors"
						>
							Twitter
						</a>
					</div>
				</div>
			</div>


			<div className="mt-5 border-t pt-3.5 text-center text-[11px]">
				© {new Date().getFullYear()} TechStore. All rights reserved.
			</div>
		</footer>
	);
}

export default Footer;
