import {
	createBrowserRouter,
	Route,
	createRoutesFromElements,
	RouterProvider,
	Navigate,
} from "react-router-dom";
import { observer } from "mobx-react-lite";

import HomePresenter from "./presenter/HomePresenter";
import AboutPresenter from "./presenter/AboutPresenter";
import SignInPresenter from "./presenter/SignInPresenter";
import SignUpPresenter from "./presenter/SignUpPresenter";
import LeaderboardPresenter from "./presenter/LeaderboardPresenter";
import HowToPlayPresenter from "./presenter/HowToPlayPresenter";
import GamePresenter from "./presenter/gamePresenter";
import ResultPresenter from "./presenter/resultPresenter";
import LogInAndStartGamePresenter from "./presenter/logInAndStartGamePresenter";

import RootLayout from "./layouts/RootLayout";

const App = observer(({ reactiveModel }) => {
	const router = createBrowserRouter(
		createRoutesFromElements(
			<Route path="/" element={<RootLayout model={reactiveModel} />}>
				<Route index element={<HomePresenter model={reactiveModel} />} />
				<Route path="about" element={<AboutPresenter />} />
				<Route
					path="signin"
					element={
						<SignInPresenter model={reactiveModel} redirectHome={true} />
					}
				/>
				<Route
					path="signup"
					element={<SignUpPresenter model={reactiveModel} />}
				/>
				<Route
					path="leaderboard"
					element={<LeaderboardPresenter model={reactiveModel} />}
				/>
				<Route
					path="worldLeaderboard"
					element={<LeaderboardPresenter model={reactiveModel} view="world" />}
				/>
				<Route
					path="USALeaderboard"
					element={<LeaderboardPresenter model={reactiveModel} view="USA" />}
				/>
				<Route path="howtoplay" element={<HowToPlayPresenter />} />
				<Route path="game" element={<GamePresenter model={reactiveModel} />} />
				<Route
					path="result"
					element={<ResultPresenter model={reactiveModel} />}
				/>
				<Route
					path="loginandstart"
					element={<LogInAndStartGamePresenter model={reactiveModel} />}
				/>
				{/* Redirect to "/" on 404 */}
				<Route path="*" element={<Navigate to="/" replace />} />
			</Route>
		)
	);
	return <RouterProvider router={router} />;
});

export default App;
