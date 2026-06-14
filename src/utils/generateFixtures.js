export const generateFixtures = (originalTeams) => {
  const fixtures = [];

  let teams = [...originalTeams];

  for (let round = 0; round < teams.length - 1; round++) {
    for (let i = 0; i < teams.length / 2; i++) {
      fixtures.push({
        id: `${round}-${i}`,
        team1: teams[i],
        team2: teams[teams.length - 1 - i],
        winner: null,
      });
    }

    const fixed = teams[0];

    teams = [
      fixed,
      teams[teams.length - 1],
      ...teams.slice(1, teams.length - 1),
    ];
  }

  return fixtures;
};