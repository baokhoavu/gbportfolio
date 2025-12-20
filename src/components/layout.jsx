import React from "react"
import PropTypes from "prop-types"

import { useDarkMode } from "../hooks"
import Header from "./header"
import Footer from "./footer"

const Layout = ({ children }) => {
  // Enables dark mode if the user's OS has an active dark theme
  const darkModeEnabled = useDarkMode()

  return (
    <div className={`w-full min-h-screen mx-auto grid grid-rows-[auto_1fr_auto] grid-cols-1 ${darkModeEnabled ? 'dark' : ''}`}>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.any,
}

export default Layout
