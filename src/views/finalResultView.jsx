export function FinalResultView ({ model, onLeaderboardClicked }) {

    return <div>Well played!<div>Total score: {model.gameLogic.totalScore} out of 25000</div><button onClick={toLeaderboardACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
        To Leaderboard</button></div>

    function toLeaderboardACB(){
        onLeaderboardClicked();
    }

}