import { LeaderboardView } from "../views/leaderboardView";
import { useEffect, useState } from "react";

const data = [
	{ rank: 1, name: "John Doe", score: 1500 },
	{ rank: 2, name: "Jane Smith", score: 1450 },
	{ rank: 3, name: "Alex Johnson", score: 1400 },
	{ rank: 4, name: "Alice Brown", score: 1300 },
	{ rank: 5, name: "Alice Brown", score: 1200 },
	{ rank: 6, name: "Alice Brown", score: 1100 },
	{ rank: 7, name: "Alice Brown", score: 1000 },
	{ rank: 8, name: "Alice Brown", score: 900 },
	{ rank: 9, name: "Alice Brown", score: 800 },
	{ rank: 10, name: "Alice Brown", score: 700 },
];

function LeaderboardPresenter() {
	// const [data, setData] = useState([]);
	// useEffect(() => {
	//   async function fetchData() {
	//     const result = await fetchLeaderboardData();
	//     setData(result);
	//   }

	//   fetchData();
	// }, []);

	return <LeaderboardView data={data} />;
}

export default LeaderboardPresenter;
