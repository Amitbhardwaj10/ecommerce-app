/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				inherit: "inherit",
				current: "currentColor",
				transparent: "transparent",
				white: "#FFFCF5",
				black: "#292D25",
				primary: "#626F47",
				secondary: "#EFEBE0",
				canvas: "#F7F5EC",
				olive: { DEFAULT: "#626F47", hover: "#505C39", soft: "#E8EDDF" },
				ink: "#292D25",
				muted: "#727568",
				border: "#E3DFD1",
				success: "#3D7A50",
				error: "#B84141",
				warning: "#A66A24",
				info: "#426B90",
			},
		},
		animation: {
			pop: "popIn 0.3s ease-out",
			bounce: "bounce 1.5s ease-in-out infinite",
			spin: "spin 1s linear infinite;",
		},
		keyframes: {
			popIn: {
				"0%": { opacity: 0, transform: "scale(0.5)" },
				"100%": { opacity: 1, transform: "scale(1)" },
			},

			bounce: {
				"0%, 100%": { transform: "translateY(0%)" },
				"50%": { transform: "translateY(-40%)" },
			},

			spin: {
				"0%": {
					transform: "rotate(0deg)",
				},
				"100%": {
					transform: "rotate(360deg)",
				},
			},
		},
	},
	plugins: [],
};
