import React from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";

// take props to put dynamic height and width of search bar
function SearchBar() {
	return (
		<>
			<div className="search-control w-full md:w-80 lg:max-w-60 xl:max-w-96 relative">
				<a href="/">
					<HiMagnifyingGlass className="w-5 h-5 absolute left-2 top-[.7rem] text-neutral-500" />
				</a>

				<input
					type="search"
					id=""
					placeholder="Search for products brands and more"
					className="w-full text-ellipsis outline-none placeholder:text-neutral-500 text-neutral-500 pl-10 px-4 placeholder:text-[.9rem] py-[.45rem] rounded-md border"
				/>
			</div>
		</>
	);
}

export default SearchBar;
