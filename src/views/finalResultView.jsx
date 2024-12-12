export function FinalResultView ({ wikiModel, onLeaderboardClicked }) {

    return <div>Well played!<div>Total score: {wikiModel.totalScore} out of 25000</div><button onClick={toLeaderboardACB}>To Leaderboard</button></div>

    function toLeaderboardACB(){
        onLeaderboardClicked();
    }

}