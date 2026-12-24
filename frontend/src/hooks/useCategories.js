import { useEffect, useState } from "react";
import { api } from "../api/api";
import catalog from "../assets/catalog-snapshot.json";
import { useDispatch } from "react-redux";
import {
	startLoading,
	stopLoading,
} from "../store/features/loading/loadingSlice";

let cache = null;
let pending = null;
const initialCategories = import.meta.env.PROD ? catalog.categories : [];

export default function useCategories() {
	const [categories, setCategories] = useState(cache || initialCategories);
	const dispatch = useDispatch();

	useEffect(() => {
		if (cache) {
			setCategories(cache);
			return;
		}

		if (!pending) {
			if (!initialCategories.length) dispatch(startLoading());
			pending = api
				.get("/categories")
				.then((res) => {
					if (!Array.isArray(res.data)) throw new Error("Invalid category response");
					const data = res.data;
					cache = data;
					return data;
				})
				.catch((err) => {
					throw err;
				})
				.finally(() => {
					pending = null;
					if (!initialCategories.length) dispatch(stopLoading());
				});
		}

		pending
			.then((data) => setCategories(Array.isArray(data) ? data : []))
			.catch(() => {});
	}, []);

	return { categories };
}
