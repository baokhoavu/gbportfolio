import { Route, Routes } from "react-router-dom";
import NotFoundPage from "./pages/404";
import ImprintPage from "./pages/imprint";
import IndexPage from "./pages/index";
import PrivacyPage from "./pages/privacy";

function App() {
	return (
		<Routes>
			<Route path="/" element={<IndexPage />} />
			<Route path="/imprint" element={<ImprintPage />} />
			<Route path="/privacy" element={<PrivacyPage />} />
			<Route path="*" element={<NotFoundPage />} />
		</Routes>
	);
}

export default App;
