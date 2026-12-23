import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setPrice } from "../../store/features/filters/filterSlice";
import { Slider } from "@mui/material";

const PriceRangeFilter = ({ min, max }) => {
	const value = useSelector((state) => state.filters.selected.price);
	const dispatch = useDispatch();
	const [localValue, setLocalValue] = useState(
		!value.length ? [min, max] : value
	);

	useEffect(() => {
		setLocalValue(!value.length ? [min, max] : value);
	}, [value, min, max]);

	const handleChange = (_, newValue) => {
		setLocalValue(newValue);
	};

	const handleChangeCommitted = (_, newValue) => {
		dispatch(setPrice(newValue));
	};

	return (
		<div className="border-t py-3 px-5">
			<h3 className="font-semibold mb-2 text-sm text-gray-800">PRICE</h3>
			<Slider
				value={localValue}
				onChange={handleChange}
				onChangeCommitted={handleChangeCommitted}
				min={min}
				step={100}
				max={max}
				size="small"
				valueLabelDisplay="auto"
				sx={{
					"& .MuiSlider-thumb": {
						color: "var(--color-primary)",
						border: "2px solid var(--color-surface)",
						boxShadow: "0 1px 4px rgb(41 45 37 / 20%)",
					},
					"& .MuiSlider-track": {
						color: "var(--color-primary)",
					},
					"& .MuiSlider-rail": {
						color: "var(--color-border)",
					},
					"& .MuiSlider-valueLabel": { backgroundColor: "var(--color-ink)" },
				}}
			/>
			<div className="price-range-values mt-2 flex items-center justify-between text-sm">
				<span>₹{value[0] ? value[0] : min}</span>
				<span>–</span>
				<span>₹{value[1] ? value[1] : max}</span>
			</div>
		</div>
	);
};

export default PriceRangeFilter;
