import './index.css'

const LatestMatch = props => {
  const {details} = props
  const {
    umpires,
    result,
    manOfTheMatch,

    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = details

  return (
    <div className="latest-card">
      <div className="latest-top">
        <div className="latest-left">
          <p className="latest-team">{competingTeam}</p>
          <p className="latest-date">{date}</p>
          <p className="latest-venue">{venue}</p>
          <p className="latest-result">{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-logo"
        />
      </div>

      <hr className="divider" />

      <div className="latest-bottom">
        <p className="label">First Innings</p>
        <p className="value">{firstInnings}</p>

        <p className="label">Second Innings</p>
        <p className="value">{secondInnings}</p>

        <p className="label">Man Of The Match</p>
        <p className="value">{manOfTheMatch}</p>

        <p className="label">Umpires</p>
        <p className="value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
