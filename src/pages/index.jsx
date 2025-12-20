import React from "react"
import { Helmet } from "react-helmet-async"

import GlobalStateProvider from "../context/provider"
import Layout from "../components/layout"
import SEO from "../components/seo"
import Hero from "../components/sections/hero"
import About from "../components/sections/about"
import Interests from "../components/sections/interests"
import Projects from "../components/sections/projects"
import Contact from "../components/sections/contact"
import { siteData } from "../data/siteData"
import { config } from "../../config"

const IndexPage = () => {
  const { seoTitle, useSeoTitleSuffix, useSplashScreen } = siteData.index

  const globalState = {
    // if useSplashScreen=false, we skip the intro by setting isIntroDone=true
    isIntroDone: useSplashScreen ? false : true,
    // darkMode is initially disabled, a hook inside the Layout component
    // will check the user's preferences and switch to dark mode if needed
    darkMode: false,
  }

  return (
    <GlobalStateProvider initialState={globalState}>
      <Layout>
        <SEO
          title={
            useSeoTitleSuffix
              ? `${seoTitle} - ${config.seoTitleSuffix}`
              : `${seoTitle}`
          }
        />
        <Hero content={[siteData.hero]} />
        <About content={[siteData.about]} />
        <Interests content={[siteData.interests]} />
        <Projects content={siteData.projects} />
        <Contact content={[siteData.contact]} />
      </Layout>
    </GlobalStateProvider>
  )
}

export default IndexPage
