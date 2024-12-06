import { LeaderboardView } from "../views/leaderboardView";
import { useEffect, useState } from "react";

const data = [
  { rank: 1, name: "John Doe", score: 1500 },
  { rank: 2, name: "Jane Smith", score: 1450 },
  { rank: 3, name: "Alex Johnson", score: 1400 },
  { rank: 4, name: "Alice Brown", score: 1300 },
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
