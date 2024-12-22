import { LeaderboardView } from "@/views/leaderboardView";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const swedenTest = [
  { rank: 1, name: "SWEDEN TEST", score: 1500 },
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

const worldTest = [
  { rank: 1, name: "WORLD TEST", score: 1500 },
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

const USATest = [
  { rank: 1, name: "USA TEST", score: 1500 },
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

function LeaderboardPresenter({ view }) {
  const navigate = useNavigate();
  // const [data, setData] = useState([]);
  // useEffect(() => {
  //   async function fetchData() {
  //     const result = await fetchLeaderboardData();
  //     setData(result);
  //   }

  //   fetchData();
  // }, []);

  if (view === "world") {
    return (
      <LeaderboardView
        data={worldTest}
        onUSAButtonClicked={navToUSALeaderboardACB}
        onSwedenButtonClicked={navToSwedenLeaderboardACB}
        disabledButton="WORLD"
      />
    );
  }

  if (view === "USA") {
    return (
      <LeaderboardView
        data={USATest}
        onWorldButtonClicked={navToWorldLeaderboardACB}
        onSwedenButtonClicked={navToSwedenLeaderboardACB}
        disabledButton="USA"
      />
    );
  }

  return (
    <LeaderboardView
      data={swedenTest}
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
