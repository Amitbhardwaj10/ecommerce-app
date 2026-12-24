import React, { useEffect, useState } from "react";
import catalog from "../assets/catalog-snapshot.json";
import { api } from "../api/api";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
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

function filterSnapshot(filters) {
	if (!import.meta.env.PROD) return [];
	const { categories, brands, colors, inStock, price } = filters;
	return catalog.products.filter(product =>
		(!categories.length || categories.includes(product.categoryName))
		&& (!brands.length || brands.includes(product.brand))
		&& (!colors.length || colors.includes(product.color))
		&& (!inStock.length || inStock.includes(product.inStock ? "1" : "0"))
		&& (price.length !== 2 || (product.price >= Math.min(...price) && product.price <= Math.max(...price)))
	);
}

function Products() {
	const [filterOptions, setFilterOptions] = useState(import.meta.env.PROD ? catalog.filters : null);
	const [filterRetry, setFilterRetry] = useState(0);
	const [filterError, setFilterError] = useState(false);
	const [retry, setRetry] = useState(0);
	const [productStatus, setProductStatus] = useState("loading");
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
		const controller = new AbortController();
		setFilterError(false);
		api.get("/products/filters", { signal: controller.signal })
			.then(({ data }) => {
				if (!controller.signal.aborted) setFilterOptions(data ?? {});
			})
			.catch(() => {
				if (!controller.signal.aborted) setFilterError(true);
			});
		return () => controller.abort();
	}, [filterRetry]);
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
		const controller = new AbortController();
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

			const preview = filterSnapshot(selectedFilters);
			setProducts(preview);
			setProductStatus(preview.length ? "preview" : "loading");
			try {
				const { data } = await api.get("/products", { params, signal: controller.signal });
				if (controller.signal.aborted) return;
				if (!Array.isArray(data)) throw new Error("Invalid catalog response");
				setProducts(data);
				setProductStatus("ready");
			} catch {
				if (!controller.signal.aborted) setProductStatus(preview.length ? "offline" : "error");
			}
		};

		fetchFilteredProducts();
		return () => controller.abort();
	}, [selectedFilters, filtersInitialized, retry]);

	const hasFilters = ["categories", "brands", "colors"].some(key => Array.isArray(filterOptions?.[key]) && filterOptions[key].length > 0)
		|| (filterOptions?.minPrice != null && filterOptions.maxPrice > filterOptions.minPrice);
	const showFilters = hasFilters && (productStatus === "ready" || isMobileFiltersOpen || products.length > 0);

	return (
		<div className="page-wrap">
			<div className="eyebrow">Tech gear &amp; accessories</div>
			<div className="flex items-end justify-between gap-4 mb-8">
				<div>
					<h1 className="page-heading">Gear for the way you work and play.</h1>
					<p className="page-lede">Thoughtfully selected tech, made to fit into everyday life.</p>
				</div>
				{showFilters && <button className="button-outline md:hidden" aria-expanded={isMobileFiltersOpen} aria-controls="products-filter-panel" onClick={() => setIsMobileFiltersOpen(true)}>
					<HiOutlineAdjustmentsHorizontal className="w-5 h-5" /> Filters
				</button>}
			</div>
			<div className={showFilters ? "grid md:grid-cols-[235px_minmax(0,1fr)] gap-8 items-start" : ""}>
				{showFilters && <>
					<button type="button" className={`products-filter-backdrop ${isMobileFiltersOpen ? "is-open" : ""}`} aria-label="Close filters" onClick={() => setIsMobileFiltersOpen(false)} />
					<aside id="products-filter-panel" className={`filter-panel products-filter-panel ${isMobileFiltersOpen ? "is-open" : ""}`} aria-label="Product filters">
						<FilterSidebar filterOptions={filterOptions} onClose={() => setIsMobileFiltersOpen(false)} />
						<button className="button-primary products-filter-apply" onClick={() => setIsMobileFiltersOpen(false)}>{productStatus === "ready" ? `Show ${products.length} ${products.length === 1 ? "item" : "items"}` : "Done"}</button>
					</aside>
				</>}
				{productStatus === "loading" ? (
					<div role="status" className="product-grid">
						<span className="sr-only">Loading products…</span>
						{Array.from({ length: 6 }, (_, i) => (
							<div key={i} aria-hidden="true" className="catalog-skeleton">
								<span /><span /><span />
							</div>
						))}
					</div>
				) : productStatus === "error" ? (
					<div className="empty-state" role="alert">
						<h2>Couldn’t load products</h2>
						<button className="button-primary mt-4" onClick={() => { setRetry(value => value + 1); if (filterError) setFilterRetry(value => value + 1); }}>Try again</button>
					</div>
				) : (
					<section className="min-w-0">
						{productStatus === "offline" && (
							<p className="mb-4 text-sm" role="status">
								Showing the saved catalog. Prices and stock may have changed.{" "}
								<button type="button" className="underline" onClick={() => setRetry(value => value + 1)}>Refresh</button>
							</p>
						)}
						{filterError && (
							<p className="mb-4 text-sm" role="alert">
								Filters are unavailable.{" "}
								<button className="underline" onClick={() => setFilterRetry(value => value + 1)}>Retry filters</button>
							</p>
						)}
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
								{showFilters && <p>Try clearing a filter or choosing different options.</p>}
							</div>
						)}
					</section>
				)}
			</div>
		</div>
	);
}

export default Products;
