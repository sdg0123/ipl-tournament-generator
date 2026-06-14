import { useState } from "react";
import teamLogos from "../assets/teamLogos";

function Playoffs({ top4 }) {
  const [q1Winner, setQ1Winner] = useState(null);
  const [q1Loser, setQ1Loser] = useState(null);

  const [elimWinner, setElimWinner] = useState(null);

  const [q2Winner, setQ2Winner] = useState(null);

  const [champion, setChampion] = useState(null);

  if (top4.length < 4) return null;

  const first = top4[0].team;
  const second = top4[1].team;
  const third = top4[2].team;
  const fourth = top4[3].team;

  const handleQ1Winner = (winner) => {
    setQ1Winner(winner);

    if (winner === first) {
      setQ1Loser(second);
    } else {
      setQ1Loser(first);
    }
  };

  return (
    <div className="section">
      <h2>🏆 IPL Playoffs</h2>

      {/* QUALIFIER 1 */}

      <h3>Qualifier 1</h3>

      <div className="match-card">
        <div
          className={`team-section ${
            q1Winner === first
              ? "winner"
              : q1Winner
              ? "loser"
              : ""
          }`}
        >
          <img
            src={teamLogos[first]}
            alt={first}
            className="team-logo"
          />

          <h3>{first}</h3>

          {!q1Winner && (
            <button onClick={() => handleQ1Winner(first)}>
              Winner
            </button>
          )}
        </div>

        <div className="vs">VS</div>

        <div
          className={`team-section ${
            q1Winner === second
              ? "winner"
              : q1Winner
              ? "loser"
              : ""
          }`}
        >
          <img
            src={teamLogos[second]}
            alt={second}
            className="team-logo"
          />

          <h3>{second}</h3>

          {!q1Winner && (
            <button onClick={() => handleQ1Winner(second)}>
              Winner
            </button>
          )}
        </div>
      </div>

      {/* ELIMINATOR */}

      <h3>Eliminator</h3>

      <div className="match-card">
        <div
          className={`team-section ${
            elimWinner === third
              ? "winner"
              : elimWinner
              ? "loser"
              : ""
          }`}
        >
          <img
            src={teamLogos[third]}
            alt={third}
            className="team-logo"
          />

          <h3>{third}</h3>

          {!elimWinner && (
            <button onClick={() => setElimWinner(third)}>
              Winner
            </button>
          )}
        </div>

        <div className="vs">VS</div>

        <div
          className={`team-section ${
            elimWinner === fourth
              ? "winner"
              : elimWinner
              ? "loser"
              : ""
          }`}
        >
          <img
            src={teamLogos[fourth]}
            alt={fourth}
            className="team-logo"
          />

          <h3>{fourth}</h3>

          {!elimWinner && (
            <button onClick={() => setElimWinner(fourth)}>
              Winner
            </button>
          )}
        </div>
      </div>

      {/* QUALIFIER 2 */}

      <h3>Qualifier 2</h3>

      <div className="match-card">
        <div
          className={`team-section ${
            q2Winner === q1Loser
              ? "winner"
              : q2Winner
              ? "loser"
              : ""
          }`}
        >
          {q1Loser && (
            <img
              src={teamLogos[q1Loser]}
              alt={q1Loser}
              className="team-logo"
            />
          )}

          <h3>{q1Loser || "TBA"}</h3>

          {q1Loser && elimWinner && !q2Winner && (
            <button onClick={() => setQ2Winner(q1Loser)}>
              Winner
            </button>
          )}
        </div>

        <div className="vs">VS</div>

        <div
          className={`team-section ${
            q2Winner === elimWinner
              ? "winner"
              : q2Winner
              ? "loser"
              : ""
          }`}
        >
          {elimWinner && (
            <img
              src={teamLogos[elimWinner]}
              alt={elimWinner}
              className="team-logo"
            />
          )}

          <h3>{elimWinner || "TBA"}</h3>

          {q1Loser && elimWinner && !q2Winner && (
            <button onClick={() => setQ2Winner(elimWinner)}>
              Winner
            </button>
          )}
        </div>
      </div>

      {/* FINAL */}

      <h3>Final</h3>

      <div className="match-card">
        <div
          className={`team-section ${
            champion === q1Winner
              ? "winner"
              : champion
              ? "loser"
              : ""
          }`}
        >
          {q1Winner && (
            <img
              src={teamLogos[q1Winner]}
              alt={q1Winner}
              className="team-logo"
            />
          )}

          <h3>{q1Winner || "TBA"}</h3>

          {q1Winner && q2Winner && !champion && (
            <button onClick={() => setChampion(q1Winner)}>
              Champion
            </button>
          )}
        </div>

        <div className="vs">VS</div>

        <div
          className={`team-section ${
            champion === q2Winner
              ? "winner"
              : champion
              ? "loser"
              : ""
          }`}
        >
          {q2Winner && (
            <img
              src={teamLogos[q2Winner]}
              alt={q2Winner}
              className="team-logo"
            />
          )}

          <h3>{q2Winner || "TBA"}</h3>

          {q1Winner && q2Winner && !champion && (
            <button onClick={() => setChampion(q2Winner)}>
              Champion
            </button>
          )}
        </div>
      </div>

      {champion && (
        <div className="champion-card">
          <div className="trophy">🏆</div>

          <img
            src={teamLogos[champion]}
            alt={champion}
            className="team-logo"
          />

          <h1>{champion}</h1>

          <h2>IPL Champion</h2>
        </div>
      )}
    </div>
  );
}

export default Playoffs;