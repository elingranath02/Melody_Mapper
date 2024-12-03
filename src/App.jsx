import {
	createBrowserRouter,
	Route,
	createRoutesFromElements,
	RouterProvider,
} from "react-router-dom";

// Presenters
import HomePresenter from "./presenter/HomePresenter";
import AboutPresenter from "./presenter/AboutPresenter";
import SignInPresenter from "./presenter/SignInPresenter";
import SignUpPresenter from "./presenter/SignUpPresenter";
import LeaderboardPresenter from "./presenter/LeaderboardPresenter";
import HowToPlayPresenter from "./presenter/HowToPlayPresenter";
import GamePresenter from "./presenter/gamePresenter";

// Layout
import RootLayout from "./layouts/RootLayout";


const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<RootLayout />}>
			<Route index element={<HomePresenter />} />
			<Route path="about" element={<AboutPresenter />} />
			<Route path="signin" element={<SignInPresenter />} />
			<Route path="signup" element={<SignUpPresenter />} />
			<Route path="leaderboard" element={<LeaderboardPresenter />} />
			<Route path="howtoplay" element={<HowToPlayPresenter />} />
			<Route path="game" element={<GamePresenter />} />
		</Route>
	)
);

function App() {
	return <RouterProvider router={router} />;
}

export default App;
