import React from "react";
import CategoryFilter from "./subComponents/CategoryFilter";
import BrandFilter from "./subComponents/BrandFilter";
import ColorFilter from "./subComponents/ColorFilter";
import PriceRangeFilter from "./subComponents/PriceRangeFilter";
import { useDispatch, useSelector } from "react-redux";
import {
	clearFilters,
	toggleFilter,
} from "../store/features/filters/filterSlice";
import AvailabilityFilter from "./subComponents/AvailabilityFilter";

const FilterSidebar = ({ filterOptions, onClose }) => {
	const dispatch = useDispatch();
	const { categories, brands, colors, inStock, minPrice, maxPrice } =
		filterOptions || {};
	const { selected } = useSelector((state) => state.filters);

	const handleToggle = (key, value) => {
		dispatch(toggleFilter({ key, value }));
	};

	const isFilterActive = Object.values(selected).some((value) => {
		if (value.length === 2 && typeof value[0] === "number") {
			return value[0] > minPrice || value[1] < maxPrice;
		}

		return value.length > 0;
	});

	return (
		<div className="w-full">
			<div className="flex items-center justify-between py-3 px-5">
				<h2 className="font-bold text-lg">FILTERS</h2>
				<div className="filter-header-actions">
					<button
						type="button"
						className={`filter-clear-button ${!isFilterActive ? "hidden" : ""}`}
						onClick={() => dispatch(clearFilters())}
					>
						Clear all
					</button>
					<button type="button" className="mobile-filter-close" onClick={onClose} aria-label="Close filters">
						Done
					</button>
				</div>
			</div>

			<div>
				{categories?.length > 0 && (
					<CategoryFilter
						options={categories}
						selected={selected.categories}
						onToggle={(value) => handleToggle("categories", value)}
					/>
				)}
				{brands?.length > 0 && (
					<BrandFilter
						options={brands}
						selected={selected.brands}
						onToggle={(value) => handleToggle("brands", value)}
					/>
				)}
				{colors?.length > 0 && (
					<ColorFilter
						options={colors}
						selected={selected.colors}
						onToggle={(value) => handleToggle("colors", value)}
					/>
				)}
				{minPrice != null && maxPrice > minPrice && (
					<PriceRangeFilter min={minPrice} max={maxPrice} />
				)}
				{inStock?.length > 0 && (
					<AvailabilityFilter
						options={inStock}
						selected={selected.inStock}
						onToggle={(value) => handleToggle("inStock", value)}
					/>
				)}
			</div>
		</div>
	);
};

export default FilterSidebar;
