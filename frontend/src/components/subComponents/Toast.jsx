import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { HiCheck, HiExclamationTriangle, HiInformationCircle, HiXMark } from "react-icons/hi2";
import { hideToast } from "../../store/features/toast/toastSlice";

const duration = 3500;
const toastTypes = {
	success: { Icon: HiCheck },
	error: { Icon: HiExclamationTriangle },
	info: { Icon: HiInformationCircle },
};

const Toast = () => {
	const { message, type, show, id } = useSelector((state) => state.toast);
	const dispatch = useDispatch();
	const toast = toastTypes[type] || toastTypes.info;
	const Icon = toast.Icon;

	useEffect(() => {
		if (!show) return undefined;
		const timer = setTimeout(() => dispatch(hideToast()), duration);
		return () => clearTimeout(timer);
	}, [show, id, dispatch]);

	return (
		<div key={id} style={{ "--toast-duration": duration + "ms" }} className={`toast-notice toast-${type || "info"}`} role="status" aria-live="polite">
			<span className="toast-icon"><Icon aria-hidden="true" /></span>
			<div className="toast-copy">
				<p>{typeof message === "string" ? message : String(message ?? "")}</p>
			</div>
			<button type="button" className="toast-dismiss" onClick={() => dispatch(hideToast())} aria-label="Dismiss message">
				<HiXMark aria-hidden="true" />
			</button>
		</div>
	);
};

export default Toast;
