// Centralized environment variable configuration
// This file provides a clean interface for accessing environment variables
// with fallbacks and type safety

export const config = {
	// Development Configuration
	dev: {
		port: Number.parseInt(import.meta.env.VITE_DEV_PORT) || 5173,
		host: import.meta.env.VITE_DEV_HOST || "localhost",
	},

	// Site Configuration
	site: {
		url: import.meta.env.VITE_SITE_URL || "https://your-portfolio.com",
		title: import.meta.env.VITE_SITE_TITLE || "Bao Portfolio",
		description:
			import.meta.env.VITE_SITE_DESCRIPTION ||
			"A modern one-page portfolio with a clean yet expressive design.",
	},

	// Social Media URLs
	social: {
		linkedin:
			import.meta.env.VITE_LINKEDIN_URL ||
			"https://www.linkedin.com/in/baokhoadvu/",
		github:
			import.meta.env.VITE_GITHUB_BAOKHOAVU || "https://github.com/baokhoavu",
	},

	// Project URLs
	projects: {
		kristeenajs: {
			github:
				import.meta.env.VITE_GITHUB_KRISTEENAJS ||
				"https://github.com/baokhoavu/kristeenajs",
			demo:
				import.meta.env.VITE_KRISTEENAJS_APP ||
				"https://kristeenajs.vercel.app/",
		},
		baocovidmap: {
			github:
				import.meta.env.VITE_GITHUB_BAOCOVIDMAP ||
				"https://github.com/baokhoavu/baocovidmap",
			demo:
				import.meta.env.VITE_BAOCOVIDMAP_APP ||
				"https://baocovidmap.vercel.app/",
		},
		serverOci: {
			github:
				import.meta.env.VITE_GITHUB_SERVER_OCI ||
				"https://github.com/baokhoavu/server_oci",
			demo:
				import.meta.env.VITE_BAOKHOAVU_OCI || "https://baokhoavu.com/ab20_oci/",
		},
		baolog: {
			github:
				import.meta.env.VITE_GITHUB_BAOLOG ||
				"https://github.com/baokhoavu/baolog",
		},
	},

	// Contact Information
	contact: {
		email: import.meta.env.VITE_EMAIL || "baokhoadev@gmail.com",
		exampleEmail: import.meta.env.VITE_EXAMPLE_EMAIL || "mail@example.com",
	},

	// External Resources
	resources: {
		mitLicense:
			import.meta.env.VITE_MIT_LICENSE || "https://opensource.org/licenses/MIT",
		gatsbyDocs: import.meta.env.VITE_GATSBY_DOCS || "https://www.gatsbyjs.org",
		reactDocs: import.meta.env.VITE_REACT_DOCS || "https://reactjs.org",
		styledComponents:
			import.meta.env.VITE_STYLED_COMPONENTS || "https://styled-components.com",
		biomeDocs: import.meta.env.VITE_BIOME_DOCS || "https://biomejs.dev",
		viteDocs: import.meta.env.VITE_VITE_DOCS || "https://vitejs.dev",
		vitestDocs: import.meta.env.VITE_VITEST_DOCS || "https://vitest.dev",
		mdxSyntax:
			import.meta.env.VITE_MDX_MARKDOWN_SYNTAX ||
			"https://www.gatsbyjs.org/docs/mdx/markdown-syntax/",
		mdxWriting:
			import.meta.env.VITE_MDX_WRITING_PAGES ||
			"https://www.gatsbyjs.org/docs/mdx/writing-pages/",
	},

	// Demo URLs
	demos: {
		liveDemo: import.meta.env.VITE_LIVE_DEMO || "https://your-demo-url.com",
		personalWebsite:
			import.meta.env.VITE_PERSONAL_WEBSITE || "https://your-website.com",
		portfolio:
			import.meta.env.VITE_PORTFOLIO_URL || "https://your-portfolio.com",
	},

	// Assets
	assets: {
		mediumLogo:
			import.meta.env.VITE_MEDIUM_LOGO ||
			"http://logok.org/wp-content/uploads/2015/10/Medium-logo-old.png",
		showLicense:
			import.meta.env.VITE_SHOW_LICENSE ||
			"http://showalicense.com/?fullname=Your+Name&year=2025#license-mit",
	},
};

// Helper functions for common operations
export const getDevServerUrl = () =>
	`http://${config.dev.host}:${config.dev.port}`;

export const getProjectUrl = (projectKey, type = "github") => {
	const project = config.projects[projectKey];
	return project ? project[type] : null;
};

export const getSocialUrl = (platform) => {
	return config.social[platform] || null;
};

export const getResourceUrl = (resourceKey) => {
	return config.resources[resourceKey] || null;
};
