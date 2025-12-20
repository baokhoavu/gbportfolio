// Static data for the portfolio - converted from MDX files
import { config } from "../utils/config";

export const siteData = {
	index: {
		seoTitle: "Bao Portfolio",
		useSeoTitleSuffix: false,
		useSplashScreen: false,
	},
	hero: {
		greetings: "Woof",
		icon: "/content/index/hero/psyduck.png",
		title: "Baokhoa Vu",
		subtitlePrefix: "Full Stack",
		subtitle: "Developer",
		description:
			"Welcome to my portfolio! I'm a passionate full-stack developer with expertise in modern web technologies.",
	},
	about: {
		title: "About Me",
		body: "I'm a passionate full-stack developer...",
		image: "/content/index/about/profile.jpg",
	},
	interests: {
		title: "Interests",
		shownItems: 6,
		interests: [
			{ name: "React", icon: "/icons/react.png" },
			{ name: "Node.js", icon: "/icons/nodejs.png" },
			// Add more interests
		],
	},
	projects: [
		{
			node: {
				frontmatter: {
					title: "Projects",
					buttonVisible: true,
					buttonUrl: "/projects",
					buttonText: "View All Projects",
				},
			},
		},
		{
			title: "KristeeNAJS",
			description:
				"A modern e-commerce platform built with Next.js and Snipcart",
			external: true,
			github: config.projects.kristeenajs.github,
			demo: config.projects.kristeenajs.demo,
			tags: ["Next.js", "TypeScript", "Snipcart", "SCSS"],
			visible: true,
			position: 1,
		},
		{
			title: "BaoCovidMap",
			description: "Interactive COVID-19 data visualization dashboard",
			external: true,
			github: config.projects.baocovidmap.github,
			demo: config.projects.baocovidmap.demo,
			tags: ["React", "Leaflet", "COVID-19 API"],
			visible: true,
			position: 2,
		},
		{
			title: "Server OCI",
			description:
				"Backend API server built with Node.js and deployed on Oracle Cloud",
			external: true,
			github: config.projects.serverOci.github,
			demo: config.projects.serverOci.demo,
			tags: ["Node.js", "Oracle Cloud", "API"],
			visible: true,
			position: 3,
		},
		{
			title: "BaoLog",
			description: "Personal blog and content management system",
			external: true,
			github: config.projects.baolog.github,
			tags: ["Gatsby", "MDX", "Sanity CMS"],
			visible: true,
			position: 4,
		},
	],
	contact: {
		frontmatter: {
			title: "Contact",
			name: "Baokhoa Vu",
			email: config.contact.email,
			profileImage: "/content/male.png",
		},
		body: "Feel free to reach out to me for any inquiries or collaborations.",
	},
};
