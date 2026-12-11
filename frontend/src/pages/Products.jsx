import React, { useEffect, useRef, useState } from "react";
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
	const dispatch = useDispatch();
	const selectedFilters = useSelector((state) => state.filters.selected);
	const [searchParams, setSearchParams] = useSearchParams();
	const [filtersInitialized, setFiltersInitialized] = useState(false); // NEW
	const ref = useRef();

	// Only initialize Redux filter state from URL ONCE (on mount)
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

	// Fetch filter options once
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

	// Update URL query params whenever Redux filter state changes
	useEffect(() => {
		if (!filtersInitialized) return; // Prevent premature param update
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

	// Fetch filtered products only when Redux filters change
	useEffect(() => {
		if (!filtersInitialized) return; // Don't fetch until filters are set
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
			<div className="eyebrow">The collection · considered essentials</div>
			<div className="flex items-end justify-between gap-4 mb-8">
				<div>
					<h1 className="page-heading">Gear for the way you work and play.</h1>
					<p className="page-lede">Thoughtfully selected tech, made to fit into everyday life.</p>
				</div>
				<button className="button-outline md:hidden" onClick={() => (ref.current.style.display = "block")}>
					<HiOutlineAdjustmentsHorizontal className="w-5 h-5" /> Filters
				</button>
			</div>
			<div className="grid md:grid-cols-[235px_minmax(0,1fr)] gap-8 items-start">
				<aside ref={ref} className="filter-panel hidden md:block overflow-y-auto md:static fixed inset-0 z-50 md:z-auto p-4">
					<FilterSidebar filterOptions={filterOptions} />
					<button className="button-primary w-full mt-4 md:hidden" onClick={() => (ref.current.style.display = "none")}>Show {products.length} items</button>
				</aside>
				<section className="min-w-0">
					<div className="flex justify-between items-center border-b border-[var(--color-border)] pb-4 mb-5">
						<div className="collection-count"><strong>{products.length}</strong> {products.length === 1 ? "item" : "items"}</div>
						<div className="collection-note">A considered collection</div>
					</div>
					<div className="product-grid">
						{products.map((product) => <ProductCard key={product.productId} {...product} />)}
					</div>
					{products.length === 0 && <div className="empty-state"><h2>No products found</h2><p>Try adjusting your filters to discover more from the collection.</p></div>}
				</section>
			</div>
		</div>
	);
}

export default Products;
