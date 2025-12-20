if (!self.define) {
	let e;
	const s = {};
	const i = (i, n) => (
		(i = new URL(`${i}.js`, n).href),
		s[i] ||
			new Promise((s) => {
				if ("document" in self) {
					const e = document.createElement("script");
					(e.src = i), (e.onload = s), document.head.appendChild(e);
				} else (e = i), importScripts(i), s();
			}).then(() => {
				const e = s[i];
				if (!e) throw new Error(`Module ${i} didn’t register its module`);
				return e;
			})
	);
	self.define = (n, r) => {
		const t =
			e ||
			("document" in self ? document.currentScript.src : "") ||
			location.href;
		if (s[t]) return;
		const o = {};
		const l = (e) => i(e, t);
		const d = { module: { uri: t }, exports: o, require: l };
		s[t] = Promise.all(n.map((e) => d[e] || l(e))).then((e) => (r(...e), o));
	};
}
define(["./workbox-8c29f6e4"], (e) => {
	self.skipWaiting(),
		e.clientsClaim(),
		e.precacheAndRoute(
			[
				{ url: "registerSW.js", revision: "1872c500de691dce40960bb85481de07" },
				{ url: "index.html", revision: "570f8d7a160fbde671137eb59b3b01d4" },
				{ url: "assets/index-CfaMNNlT.css", revision: null },
				{ url: "assets/index-BHAeQkZ5.js", revision: null },
				{
					url: "manifest.webmanifest",
					revision: "7534f037b85b2b80f260c97e4be5b361",
				},
			],
			{},
		),
		e.cleanupOutdatedCaches(),
		e.registerRoute(
			new e.NavigationRoute(e.createHandlerBoundToURL("index.html")),
		);
});
