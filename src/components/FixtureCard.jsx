import teamLogos from "../assets/teamLogos";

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
        <img
          src={teamLogos[match.team1]}
          alt={match.team1}
          className="team-logo"
        />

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
        <img
          src={teamLogos[match.team2]}
          alt={match.team2}
          className="team-logo"
        />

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