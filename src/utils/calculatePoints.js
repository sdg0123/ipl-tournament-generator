export const calculatePoints = (teams, fixtures) => {
  const table = {};

  teams.forEach((team) => {
    table[team] = {
      team,
      played: 0,
      won: 0,
      lost: 0,
      points: 0,
    };
  });

  fixtures.forEach((match) => {
    if (!match.winner) return;

    table[match.team1].played++;
    table[match.team2].played++;

    table[match.winner].won++;
    table[match.winner].points += 2;

    const loser =
      match.winner === match.team1
        ? match.team2
        : match.team1;

    table[loser].lost++;
  });

  return Object.values(table).sort(
    (a, b) => b.points - a.points
  );
};