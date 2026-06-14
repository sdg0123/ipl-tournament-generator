function FixtureCard({ match, onSelectWinner }) {
  return (
    <div className="match-card">
      <div
        className={`team-section ${
          match.winner
            ? match.winner === match.team1
              ? "winner"
              : "loser"
            : ""
        }`}
      >
        <h3>{match.team1}</h3>

        {!match.winner && (
          <button
            onClick={() =>
              onSelectWinner(
                match.id,
                match.team1
              )
            }
          >
            Mark Winner
          </button>
        )}
      </div>

      <div className="vs">VS</div>

      <div
        className={`team-section ${
          match.winner
            ? match.winner === match.team2
              ? "winner"
              : "loser"
            : ""
        }`}
      >
        <h3>{match.team2}</h3>

        {!match.winner && (
          <button
            onClick={() =>
              onSelectWinner(
                match.id,
                match.team2
              )
            }
          >
            Mark Winner
          </button>
        )}
      </div>
    </div>
  );
}

export default FixtureCard;