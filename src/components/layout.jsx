import PropTypes from "prop-types";
import React, { useContext } from "react";
import { ThemeProvider } from "styled-components";

import Context from "../context";
import { useDarkMode } from "../hooks";
import { darkTheme, lightTheme } from "../styles/theme";
import Footer from "./footer";
import Header from "./header";

const Layout = ({ children }) => {
	// Enables dark mode if the user's OS has an active dark theme
	const darkModeEnabled = useDarkMode();
	const { state } = useContext(Context);
	const { darkMode } = state;

	const theme = darkMode ? darkTheme : lightTheme;

	return (
		<ThemeProvider theme={theme}>
			<div
				className={`w-full min-h-screen mx-auto grid grid-rows-[auto_1fr_auto] grid-cols-1 ${darkModeEnabled ? "dark" : ""}`}
			>
				<Header />
				<main id="main-content" className="flex-1">
					{children}
				</main>
				<Footer />
			</div>
		</ThemeProvider>
	);
};

Layout.propTypes = {
	children: PropTypes.any,
};

export default Layout;
