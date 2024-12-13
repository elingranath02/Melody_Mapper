export function FinalResultView ({ wikiModel, onLeaderboardClicked }) {

    return <div>Well played!<div>Total score: {wikiModel.totalScore} out of 25000</div><button onClick={toLeaderboardACB} className="px-3 py-1 border border-black rounded-3xl text-4xl">
        To Leaderboard</button></div>

    function toLeaderboardACB(){
        onLeaderboardClicked();
    }

}