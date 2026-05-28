import { useState } from 'react';
import { Bracket } from 'react-brackets';
import CustomSeed from './CustomSeed';
import MatchModal from './MatchModal';

const TournamentBracket = ({ tournamentDetails, rounds, changeScore, changeTeamName, updateMatchDetails, isAdmin, onBack }) => {
    const [selectedMatch, setSelectedMatch] = useState(null);

    const handleOpenDetail = (roundIndex, seedIndex, seed) => {
        setSelectedMatch({ roundIndex, seedIndex, seed });
    };

    return (
        <>
            <div className="nav-header">
                <button onClick={onBack} className="btn-back">
                    ← Zpět na rozcestník
                </button>

                {/* Tady jsou ty čisté třídy místo inline stylů */}
                <div className="nav-title-container">
                    <h2 className="tournament-title">{tournamentDetails?.name}</h2>
                    <p className="tournament-format">
                        (Best of {tournamentDetails?.format})
                    </p>
                </div>

                {/* Prázdný div s třídou, aby to vyvážilo tlačítko "Zpět" a nápis byl přesně uprostřed */}
                <div className="nav-spacer"></div>
            </div>

            <div className="bracket-wrapper">
                <Bracket
                    rounds={rounds}
                    renderSeedComponent={(props) => (
                        <CustomSeed
                            {...props}
                            changeScore={changeScore}
                            changeTeamName={changeTeamName}
                            onOpenDetail={handleOpenDetail}
                            isAdmin={isAdmin}
                        />
                    )}
                />
            </div>

            {selectedMatch && (
                <MatchModal
                    matchData={selectedMatch.seed}
                    roundIndex={selectedMatch.roundIndex}
                    seedIndex={selectedMatch.seedIndex}
                    format={tournamentDetails?.format || 5}
                    isAdmin={isAdmin}
                    onClose={() => setSelectedMatch(null)}
                    onSaveDetails={updateMatchDetails}
                />
            )}
        </>
    );
};

export default TournamentBracket;