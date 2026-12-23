import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/features/auth/authSlice";
import { showToast } from "../store/features/toast/toastSlice";
import { api } from "../api/api";

export default function useSignOut(onClose) {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	return async () => {
		onClose?.();
		try {
			await api.post("/auth/logout");
			dispatch(showToast({ message: "Signed out successfully", type: "success" }));
		} catch {
			dispatch(showToast({ message: "Signed out on this device", type: "info" }));
		}
		dispatch(logout());
		navigate("/");
	};
}
