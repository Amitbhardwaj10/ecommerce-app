import { useSelector } from "react-redux";
import "./Loading.css";

const GlobalLoader = () => {
	const isLoading = useSelector((state) => state.loading.isLoading);

	if (!isLoading) {
		return null;
	}

	return (
		<div className="store-loading" role="status">
			<span className="store-loading-mark" aria-hidden="true">TS</span>
			<span className="sr-only">Loading</span>
		</div>
	);
};

export default GlobalLoader;
