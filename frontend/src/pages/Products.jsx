import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import {
	startLoading,
	stopLoading,
} from "../store/features/loading/loadingSlice";
import FilterSidebar from "../components/FilterSidebar";
import {
	setBrand,
	setCategory,
	setColor,
	setInStock,
	setPrice,
} from "../store/features/filters/filterSlice";
import { useSearchParams } from "react-router-dom";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";

function Products() {
	const [filterOptions, setFilterOptions] = useState({});
	const [products, setProducts] = useState([]);
	const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
	const dispatch = useDispatch();
	const selectedFilters = useSelector((state) => state.filters.selected);
	const [searchParams, setSearchParams] = useSearchParams();
	const [filtersInitialized, setFiltersInitialized] = useState(false);
	useEffect(() => {
		if (!isMobileFiltersOpen) return undefined;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isMobileFiltersOpen]);
	useEffect(() => {
		if (!filtersInitialized) {
			const categories =
				searchParams.get("category")?.split(",").filter(Boolean) || [];
			const brands =
				searchParams.get("brand")?.split(",").filter(Boolean) || [];
			const colors =
				searchParams.get("color")?.split(",").filter(Boolean) || [];
			const price = searchParams.get("price")?.split(",") || [];
			const inStock =
				searchParams.get("inStock")?.split(",").filter(Boolean) || [];

			if (categories.length) dispatch(setCategory(categories));
			if (brands.length) dispatch(setBrand(brands));
			if (colors.length) dispatch(setColor(colors));
			if (inStock.length) dispatch(setInStock(inStock));
			if (price.length === 2) {
				const [min, max] = price.map(Number);
				dispatch(setPrice([min, max]));
			}
			setFiltersInitialized(true);
		}
	}, [filtersInitialized, searchParams, dispatch]);
	useEffect(() => {
		const fetchFilterOptions = async () => {
			try {
				const res = await api.get("/products/filters");
				setFilterOptions(res.data);
			} catch (err) {
				console.error("Error fetching filter options:", err);
			}
		};
		fetchFilterOptions();
	}, []);
	useEffect(() => {
		if (!filtersInitialized) return;
		const params = {};
		if (selectedFilters.categories.length)
			params.category = selectedFilters.categories.join(",");
		if (selectedFilters.brands.length)
			params.brand = selectedFilters.brands.join(",");
		if (selectedFilters.colors.length)
			params.color = selectedFilters.colors.join(",");
		if (selectedFilters.inStock.length)
			params.inStock = selectedFilters.inStock.join(",");
		if (
			selectedFilters.price.length === 2 &&
			selectedFilters.price[0] != null &&
			selectedFilters.price[1] != null
		) {
			params.price = `${selectedFilters.price[0]},${selectedFilters.price[1]}`;
		}
		setSearchParams(params, { replace: true });
	}, [selectedFilters, setSearchParams, filtersInitialized]);
	useEffect(() => {
		if (!filtersInitialized) return;
		const fetchFilteredProducts = async () => {
			const params = {};
			if (selectedFilters.categories.length)
				params.category = selectedFilters.categories.join(",");
			if (selectedFilters.brands.length)
				params.brand = selectedFilters.brands.join(",");
			if (selectedFilters.colors.length)
				params.color = selectedFilters.colors.join(",");
			if (selectedFilters.inStock.length)
				params.inStock = selectedFilters.inStock.join(",");
			if (
				selectedFilters.price.length === 2 &&
				selectedFilters.price[0] != null &&
				selectedFilters.price[1] != null
			) {
				params.price = `${selectedFilters.price[0]},${selectedFilters.price[1]}`;
			}

			dispatch(startLoading());
			try {
				const res = await api.get("/products", { params });
				setProducts(Array.isArray(res.data) ? res.data : []);
			} catch (error) {
				console.error("Error fetching products:", error);
				setProducts([]);
			} finally {
				dispatch(stopLoading());
			}
		};

		fetchFilteredProducts();
	}, [selectedFilters, dispatch, filtersInitialized]);

	return (
		<div className="page-wrap">
			<div className="eyebrow">Tech gear &amp; accessories</div>
			<div className="flex items-end justify-between gap-4 mb-8">
				<div>
					<h1 className="page-heading">Gear for the way you work and play.</h1>
					<p className="page-lede">Thoughtfully selected tech, made to fit into everyday life.</p>
				</div>
				<button className="button-outline md:hidden" aria-expanded={isMobileFiltersOpen} aria-controls="products-filter-panel" onClick={() => setIsMobileFiltersOpen(true)}>
					<HiOutlineAdjustmentsHorizontal className="w-5 h-5" /> Filters
				</button>
			</div>
			<div className="grid md:grid-cols-[235px_minmax(0,1fr)] gap-8 items-start">
				<button type="button" className={`products-filter-backdrop ${isMobileFiltersOpen ? "is-open" : ""}`} aria-label="Close filters" onClick={() => setIsMobileFiltersOpen(false)} />
				<aside id="products-filter-panel" className={`filter-panel products-filter-panel ${isMobileFiltersOpen ? "is-open" : ""}`} aria-label="Product filters">
					<FilterSidebar filterOptions={filterOptions} onClose={() => setIsMobileFiltersOpen(false)} />
					<button className="button-primary products-filter-apply" onClick={() => setIsMobileFiltersOpen(false)}>Show {products.length} {products.length === 1 ? "item" : "items"}</button>
				</aside>
				<section className="min-w-0">
					<div className="flex justify-between items-center border-b border-[var(--color-border)] pb-4 mb-5">
						<div className="collection-count"><strong>{products.length}</strong> {products.length === 1 ? "item" : "items"}</div>
					</div>
					<div className="product-grid">
						{products.map((product) => <ProductCard key={product.productId} {...product} />)}
					</div>
					{products.length === 0 && (
						<div className="empty-state">
							<div className="empty-state-art">
								<svg viewBox="0 0 180 140" role="img" aria-label="Magnifying glass over an empty product box">
									<rect x="20" y="14" width="140" height="112" rx="28" fill="#f5f5f7" />
									<path d="M52 49h58v42H52z" fill="#ffffff" stroke="#cfcfd4" strokeWidth="2" />
									<path d="M52 60h58M81 49v42" fill="none" stroke="#cfcfd4" strokeWidth="2" />
									<circle cx="111" cy="82" r="19" fill="#f8f6ee" stroke="#111113" strokeWidth="4" />
									<path d="m125 96 12 12" stroke="#111113" strokeWidth="5" strokeLinecap="round" />
									<path d="M66 105h30" stroke="#96969e" strokeWidth="3" strokeLinecap="round" />
								</svg>
							</div>
							<h2>No products found</h2>
							<p>Try clearing a filter or choosing different options.</p>
						</div>
					)}
				</section>
			</div>
		</div>
	);
}

export default Products;
