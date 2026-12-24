import React from "react";

function AvailabilityFilter({ options, selected, onToggle }) {
	return (
		<div className="border-t py-3 px-5">
			<h3 className="font-semibold mb-4 text-sm text-gray-800">AVAILABILITY</h3>
			<div className="flex flex-col space-y-1">
				{options.map((option) => (
					<label
						key={option.value}
						className="flex items-center cursor-pointer"
					>
						<input
							type="checkbox"
							checked={selected.includes(String(option.value))}
							onChange={() => onToggle(String(option.value))}
							className="accent-[var(--color-primary)] w-4 h-4"
						/>
						<span className="ml-2 text-sm">{option.label}</span>
					</label>
				))}
			</div>
		</div>
	);
}

export default AvailabilityFilter;
