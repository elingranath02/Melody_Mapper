import { LeaderboardView } from "@/views/leaderboardView";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function LeaderboardPresenter({ view, model }) {
	const navigate = useNavigate();

	const [userData, setUserData] = useState({});

	useEffect(() => {
		const fetchData = async () => {
			try {
				const data = await model.firebase.readAllUsersFromFirebase();

				if (data) {
					setUserData(data);
				} else {
					setUserData({});
				}
			} catch (error) {
				console.error("Error fetching user data:", error);
				setUserData({});
			}
		};

		fetchData();
	}, [view, model]);

	function fetchTopScores(country) {
		function sortScoresCB(a, b) {
			return b.score - a.score;
		}

		const topScores = [];

		Object.entries(userData).forEach(([key, user]) => {
			const score = user.topScores[country];

			if (score) {
				topScores.push({
					name: user.userAlias,
					score: score,
				});
			}
		});
		topScores.sort(sortScoresCB);
		topScores.forEach((entry, index) => {
			entry.rank = index + 1;
		});

		return topScores.slice(0, 10);
	}

	if (view === "world") {
		return (
			<LeaderboardView
				data={fetchTopScores("world")}
				onUSAButtonClicked={navToUSALeaderboardACB}
				onSwedenButtonClicked={navToSwedenLeaderboardACB}
				disabledButton="WORLD"
			/>
		);
	}

	if (view === "USA") {
		return (
			<LeaderboardView
				data={fetchTopScores("usa")}
				onWorldButtonClicked={navToWorldLeaderboardACB}
				onSwedenButtonClicked={navToSwedenLeaderboardACB}
				disabledButton="USA"
			/>
		);
	}

	return (
		<LeaderboardView
			data={fetchTopScores("swe")}
			onWorldButtonClicked={navToWorldLeaderboardACB}
			onUSAButtonClicked={navToUSALeaderboardACB}
			disabledButton="SWEDEN"
		/>
	);

	function navToWorldLeaderboardACB() {
		navigate("/worldLeaderboard");
	}

	function navToUSALeaderboardACB() {
		navigate("/USALeaderboard");
	}

	function navToSwedenLeaderboardACB() {
		navigate("/leaderboard");
	}
}

export default LeaderboardPresenter;
