import { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import './App.css';

import RoleToggle from './components/RoleToggle';
import CreateTournamentForm from './components/CreateTournamentForm';
import TournamentBracket from './components/TournamentBracket';
import { initialTournaments } from './utils/tournamentHelpers';

function App() {
  const [tournaments, setTournaments] = useState(initialTournaments);
  const [activeTournamentId, setActiveTournamentId] = useState(null);
  const [rounds, setRounds] = useState([]);
  const [isAdmin, setIsAdmin] = useState(true);

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const openTournament = (tournament) => {
    setRounds(JSON.parse(JSON.stringify(tournament.rounds)));
    setActiveTournamentId(tournament.id);
  };

  const handleDeleteTournament = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Opravdu chcete tento turnaj smazat?')) {
      setTournaments(tournaments.filter(t => t.id !== id));
    }
  };

  const handleSaveTournament = (newTournament) => {
    setTournaments([...tournaments, newTournament]);
    setIsCreating(false);
    setSearchQuery('');
  };

  const changeTeamName = (roundIndex, seedIndex, teamIndex, newName) => {
    const newRounds = JSON.parse(JSON.stringify(rounds));
    newRounds[roundIndex].seeds[seedIndex].teams[teamIndex].name = newName;
    setRounds(newRounds);
  };

  const checkAdvancement = (newRounds, roundIndex, seedIndex, requiredWins) => {
    const currentMatch = newRounds[roundIndex].seeds[seedIndex];
    let winningTeam = null;
    if (currentMatch.teams[0].score === requiredWins) winningTeam = currentMatch.teams[0];
    else if (currentMatch.teams[1].score === requiredWins) winningTeam = currentMatch.teams[1];

    if (roundIndex + 1 < newRounds.length) {
      const nextRoundIndex = roundIndex + 1;
      const nextSeedIndex = Math.floor(seedIndex / 2);
      const nextTeamIndex = seedIndex % 2;

      if (winningTeam) {
        newRounds[nextRoundIndex].seeds[nextSeedIndex].teams[nextTeamIndex].name = winningTeam.name;
        newRounds[nextRoundIndex].seeds[nextSeedIndex].teams[nextTeamIndex].players = [...winningTeam.players];
      } else {
        newRounds[nextRoundIndex].seeds[nextSeedIndex].teams[nextTeamIndex].name = 'TBD';
        newRounds[nextRoundIndex].seeds[nextSeedIndex].teams[nextTeamIndex].players = ['', '', '', '', ''];
      }
    }
  };

  const updateMatchDetails = (roundIndex, seedIndex, updatedSeed) => {
    const currentTournament = tournaments.find(t => t.id === activeTournamentId);
    const format = currentTournament?.format || 5;
    const requiredWins = Math.ceil(format / 2);

    const newRounds = JSON.parse(JSON.stringify(rounds));
    newRounds[roundIndex].seeds[seedIndex] = updatedSeed;

    checkAdvancement(newRounds, roundIndex, seedIndex, requiredWins);
    setRounds(newRounds);
  };

  const changeScore = (roundIndex, seedIndex, teamIndex, delta) => {
    const currentTournament = tournaments.find(t => t.id === activeTournamentId);
    const format = currentTournament?.format || 5;
    const requiredWins = Math.ceil(format / 2);

    const newRounds = JSON.parse(JSON.stringify(rounds));
    const currentMatch = newRounds[roundIndex].seeds[seedIndex];
    const team = currentMatch.teams[teamIndex];

    const opponentIndex = teamIndex === 0 ? 1 : 0;
    const opponentScore = currentMatch.teams[opponentIndex]?.score || 0;

    let maxScore = requiredWins;
    if (opponentScore === requiredWins) maxScore = requiredWins - 1;

    let currentScore = team.score || 0;
    let newScore = currentScore + delta;
    if (newScore < 0) newScore = 0;
    if (newScore > maxScore) newScore = maxScore;

    if (newScore !== currentScore) {
      if (!currentMatch.matchLog) currentMatch.matchLog = [];

      if (delta === 1) {
        const gameNumber = (currentMatch.teams[0].score || 0) + (currentMatch.teams[1].score || 0) + 1;
        currentMatch.matchLog.push(`Hra ${gameNumber} - Výhra: ${team.name}`);
      } else if (delta === -1) {
        const lastIndex = currentMatch.matchLog.reduce((acc, log, idx) => log.includes(team.name) ? idx : acc, -1);
        if (lastIndex !== -1) {
          currentMatch.matchLog.splice(lastIndex, 1);
        }
        currentMatch.matchLog = currentMatch.matchLog.map((log, idx) => {
          return log.replace(/^Hra \d+/, `Hra ${idx + 1}`);
        });
      }
      team.score = newScore;
    }

    checkAdvancement(newRounds, roundIndex, seedIndex, requiredWins);
    setRounds(newRounds);
  };

  const filteredTournaments = tournaments.filter(tournament =>
      tournament.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tournament.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentTournamentDetails = tournaments.find(t => t.id === activeTournamentId);

  return (
      <div className="app-container">
        <div className="student-signature">
          Jiří Purkar A25B0383P
        </div>

        <div className="top-bar-container">
          <button
              className="theme-btn"
              onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? <><FaSun className="icon" /> Piltover</> : <><FaMoon className="icon" /> Zaun</>}
          </button>
          <RoleToggle isAdmin={isAdmin} setIsAdmin={setIsAdmin} setIsCreating={setIsCreating} />
        </div>

        {activeTournamentId === null ? (
            <>
              <h1 className="header-title">LEAGUETREE</h1>

              <div className="search-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Hledat turnaj podle názvu..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {isAdmin && (
                  <>
                    <div className="dashboard-actions">
                      <button
                          onClick={() => setIsCreating(!isCreating)}
                          className={`btn-create ${isCreating ? 'cancel' : ''}`}
                      >
                        {isCreating ? 'Zrušit vytváření' : 'Vytvořit nový turnaj'}
                      </button>
                    </div>

                    {isCreating && <CreateTournamentForm onSave={handleSaveTournament} />}
                  </>
              )}

              <div className="tournament-grid">
                {filteredTournaments.length > 0 ? (
                    filteredTournaments.map((tournament) => (
                        <div
                            key={tournament.id}
                            onClick={() => openTournament(tournament)}
                            className="tournament-card"
                        >
                          <div className="tournament-card-header">
                            <h3>{tournament.name}</h3>
                            {isAdmin && (
                                <button
                                    className="btn-delete-subtle"
                                    onClick={(e) => handleDeleteTournament(e, tournament.id)}
                                >
                                  Smazat
                                </button>
                            )}
                          </div>
                          <p>{tournament.description}</p>
                          <p className="tournament-card-format">
                            Formát: Best of {tournament.format}
                          </p>
                        </div>
                    ))
                ) : (
                    <div className="no-results">
                      Žádný turnaj neodpovídá vyhledávání "{searchQuery}".
                    </div>
                )}
              </div>
            </>
        ) : (
            <TournamentBracket
                tournamentDetails={currentTournamentDetails}
                rounds={rounds}
                changeScore={changeScore}
                changeTeamName={changeTeamName}
                updateMatchDetails={updateMatchDetails}
                isAdmin={isAdmin}
                onBack={() => setActiveTournamentId(null)}
            />
        )}
      </div>
  );
}

export default App;