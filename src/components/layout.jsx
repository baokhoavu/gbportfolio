import PropTypes from "prop-types";
import React from "react";

import { useDarkMode } from "../hooks";
import Footer from "./footer";
import Header from "./header";

const Layout = ({ children }) => {
	// Enables dark mode if the user's OS has an active dark theme
	const darkModeEnabled = useDarkMode();

	return (
		<div
			className={`w-full min-h-screen mx-auto grid grid-rows-[auto_1fr_auto] grid-cols-1 ${darkModeEnabled ? "dark" : ""}`}
		>
			<Header />
			<main id="main-content" className="flex-1">
				{children}
			</main>
			<Footer />
		</div>
	);
};

Layout.propTypes = {
	children: PropTypes.any,
};

export default Layout;
