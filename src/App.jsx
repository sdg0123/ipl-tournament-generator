import { useState } from "react";
import "./App.css";

import FixtureCard from "./components/FixtureCard";
import PointsTable from "./components/PointsTable";
import Playoffs from "./components/Playoffs";

import { generateFixtures } from "./utils/generateFixtures";
import { calculatePoints } from "./utils/calculatePoints";

function App() {
  const [teamsText, setTeamsText] = useState("");
  const [teams, setTeams] = useState([]);
  const [matches, setMatches] = useState([]);

  const [qualifier1Winner, setQualifier1Winner] =
    useState("");

  const [eliminatorWinner, setEliminatorWinner] =
    useState("");

  const [qualifier2Winner, setQualifier2Winner] =
    useState("");

  const [champion, setChampion] =
    useState("");

  const createTournament = () => {
    const teamList = teamsText
      .split("\n")
      .map((team) => team.trim())
      .filter((team) => team !== "");

    if (teamList.length !== 8) {
      alert("Please enter exactly 8 teams");
      return;
    }

    setTeams(teamList);

    const fixtures = generateFixtures(teamList);

    setMatches(fixtures);

    setQualifier1Winner("");
    setEliminatorWinner("");
    setQualifier2Winner("");
    setChampion("");
  };

  const selectWinner = (matchId, winner) => {
    const updatedMatches = matches.map((match) =>
      match.id === matchId
        ? { ...match, winner }
        : match
    );

    setMatches(updatedMatches);
  };

  const pointsTable = calculatePoints(
    teams,
    matches
  );

  const top4 = pointsTable.slice(0, 4);

  const completedMatches = matches.filter(
    (match) => match.winner !== null
  ).length;

  const allLeagueMatchesCompleted =
    matches.length > 0 &&
    completedMatches === matches.length;

  return (
    <div className="app">
      <header>
        <h1>🏏 IPL Tournament Manager</h1>

        <p>
          Generate Fixtures • Track Points •
          Playoffs
        </p>
      </header>

      {/* DASHBOARD */}

      <div className="dashboard">
        <div className="stat-card">
          <h2>{teams.length}</h2>
          <p>Teams</p>
        </div>

        <div className="stat-card">
          <h2>{matches.length}</h2>
          <p>Matches</p>
        </div>

        <div className="stat-card">
          <h2>{top4.length}</h2>
          <p>Playoff Teams</p>
        </div>

        <div className="stat-card">
          <h2>{completedMatches}</h2>
          <p>Completed</p>
        </div>
      </div>

      <div className="section">
        <h2>Enter 8 Teams</h2>

        <textarea
          value={teamsText}
          onChange={(e) =>
            setTeamsText(e.target.value)
          }
          placeholder={`Mumbai Indians
Chennai Super Kings
Royal Challengers Bengaluru
Kolkata Knight Riders
Sunrisers Hyderabad
Rajasthan Royals
Lucknow Super Giants
Gujarat Titans`}
        />

        <button onClick={createTournament}>
          Generate Tournament
        </button>
      </div>

      {matches.length > 0 && (
        <>
          <div className="section">
            <h2>
              League Matches ({matches.length})
            </h2>

            {matches.map((match) => (
              <FixtureCard
                key={match.id}
                match={match}
                onSelectWinner={selectWinner}
              />
            ))}
          </div>

          <PointsTable table={pointsTable} />

          {allLeagueMatchesCompleted && (
            <Playoffs
              top4={top4}
              qualifier1Winner={
                qualifier1Winner
              }
              eliminatorWinner={
                eliminatorWinner
              }
              qualifier2Winner={
                qualifier2Winner
              }
              champion={champion}
              setQualifier1Winner={
                setQualifier1Winner
              }
              setEliminatorWinner={
                setEliminatorWinner
              }
              setQualifier2Winner={
                setQualifier2Winner
              }
              setChampion={setChampion}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;