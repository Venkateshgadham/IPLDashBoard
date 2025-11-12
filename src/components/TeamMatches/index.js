import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

const gradientClasses = {
  RCB: 'rcb',
  KKR: 'kkr',
  KXP: 'kxip',
  CSK: 'csk',
  RR: 'rr',
  MI: 'mi',
  SH: 'srh',
  DC: 'dc',
}

class TeamMatches extends Component {
  state = {
    isLoading: true,
    teamBannerUrl: '',
    latestMatch: {},
    recentMatches: [],
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  convertMatch = m => ({
    umpires: m.umpires,
    result: m.result,
    manOfTheMatch: m.man_of_the_match,
    id: m.id,
    date: m.date,
    venue: m.venue,
    competingTeam: m.competing_team,
    competingTeamLogo: m.competing_team_logo,
    firstInnings: m.first_innings,
    secondInnings: m.second_innings,
    matchStatus: m.match_status,
  })

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updated = {
      teamBannerUrl: data.team_banner_url,
      latestMatch: this.convertMatch(data.latest_match_details),
      recentMatches: data.recent_matches.map(this.convertMatch),
    }

    this.setState({...updated, isLoading: false})
  }

  render() {
    const {match} = this.props
    const {id} = match.params
    const {isLoading, teamBannerUrl, latestMatch, recentMatches} = this.state

    const gradientClass = gradientClasses[id] || 'default-bg'

    return (
      <div className={`team-matches-bg ${gradientClass}`}>
        {isLoading ? (
          <div className="loader-wrap" data-testid="loader">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className="team-matches-container">
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner"
            />

            <h2 className="section-title">Latest Matches</h2>
            <LatestMatch details={latestMatch} />

            <ul className="recent-list">
              {recentMatches.map(m => (
                <MatchCard key={m.id} details={m} />
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default TeamMatches
