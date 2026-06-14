import teamLogos from "../assets/teamLogos";

function PointsTable({ table }) {
  return (
    <div className="section">
      <h2>🏏 Points Table</h2>

      <table>
        <thead>
          <tr>
            <th>Team</th>
            <th>P</th>
            <th>W</th>
            <th>L</th>
            <th>Pts</th>
          </tr>
        </thead>

        <tbody>
          {table.map((team) => (
            <tr key={team.team}>
              <td>
                <div className="table-team">
                  <img
                    src={teamLogos[team.team]}
                    alt={team.team}
                    className="table-logo"
                  />
                  <span>{team.team}</span>
                </div>
              </td>

              <td>{team.played}</td>
              <td>{team.won}</td>
              <td>{team.lost}</td>
              <td>{team.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PointsTable;