import { useState, useEffect } from 'react';
import { FaTimes, FaCalendarAlt, FaFlagCheckered } from 'react-icons/fa';

const MatchModal = ({ matchData, roundIndex, seedIndex, format, isAdmin, onClose, onSaveDetails }) => {
    const [localMatch, setLocalMatch] = useState(JSON.parse(JSON.stringify(matchData)));

    const roles = ['Top', 'Jungle', 'Mid', 'ADC', 'Support'];
    const requiredWins = Math.ceil(format / 2);

    useEffect(() => {
        const updated = { ...localMatch };
        if (!updated.teams[0].players) updated.teams[0].players = ['', '', '', '', ''];
        if (!updated.teams[1].players) updated.teams[1].players = ['', '', '', '', ''];
        if (!updated.matchLog) updated.matchLog = [];
        if (!updated.schedule) updated.schedule = 'Termín neurčen';
        setLocalMatch(updated);
    }, [matchData]);

    const team0Wins = localMatch.matchLog?.filter(log => log.includes(localMatch.teams[0]?.name)).length || 0;
    const team1Wins = localMatch.matchLog?.filter(log => log.includes(localMatch.teams[1]?.name)).length || 0;
    const isSeriesOver = team0Wins >= requiredWins || team1Wins >= requiredWins;

    const handlePlayerChange = (teamIndex, playerIndex, value) => {
        const updated = { ...localMatch };
        updated.teams[teamIndex].players[playerIndex] = value;
        setLocalMatch(updated);
    };

    const handleNoteChange = (logIndex, baseText, newNote) => {
        const updated = { ...localMatch };
        if (newNote.trim() === '') {
            updated.matchLog[logIndex] = baseText;
        } else {
            updated.matchLog[logIndex] = `${baseText} (${newNote})`;
        }
        setLocalMatch(updated);
    };

    const handleSave = () => {
        onSaveDetails(roundIndex, seedIndex, localMatch);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title-zero">
                        {localMatch.teams[0]?.name || 'TBD'} vs {localMatch.teams[1]?.name || 'TBD'}
                    </h2>
                    <button className="btn-close" onClick={onClose}><FaTimes className="icon-center" /></button>
                </div>

                <div className="modal-series-status">
                    <div>Stav série (Best of {format}): {localMatch.teams[0]?.name} {team0Wins} - {team1Wins} {localMatch.teams[1]?.name}</div>
                    <div className="modal-series-time">
                        <FaCalendarAlt className="icon" /> {localMatch.schedule}
                    </div>
                </div>

                <div className="match-details-grid">
                    <div>
                        <h3 className="roster-title-left">Roster: {localMatch.teams[0]?.name}</h3>
                        {localMatch.teams[0]?.players?.map((player, idx) => (
                            <div key={idx}>
                                {isAdmin ? (
                                    <input
                                        className="player-input"
                                        value={player}
                                        onChange={(e) => handlePlayerChange(0, idx, e.target.value)}
                                        placeholder={roles[idx]}
                                    />
                                ) : (
                                    <div className="roster-player-display">
                                        {player || <span className="text-muted">{roles[idx]}</span>}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div>
                        <h3 className="roster-title-right">Roster: {localMatch.teams[1]?.name}</h3>
                        {localMatch.teams[1]?.players?.map((player, idx) => (
                            <div key={idx}>
                                {isAdmin ? (
                                    <input
                                        className="player-input"
                                        value={player}
                                        onChange={(e) => handlePlayerChange(1, idx, e.target.value)}
                                        placeholder={roles[idx]}
                                    />
                                ) : (
                                    <div className="roster-player-display">
                                        {player || <span className="text-muted">{roles[idx]}</span>}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {isAdmin && (
                    <div className="modal-time-setting">
                        <h4 className="modal-time-title">Nastavit čas zápasu</h4>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="Např. Sobota 18:00, 25. května ve 14:30..."
                            value={localMatch.schedule || ''}
                            onChange={(e) => setLocalMatch({ ...localMatch, schedule: e.target.value })}
                        />
                    </div>
                )}

                <div className="match-log-section">
                    <h3 className="match-log-title">Průběh zápasu (Match History)</h3>

                    {localMatch.matchLog?.length === 0 ? (
                        <p className="match-log-empty">Zatím nebyly odehrány žádné hry. Upravte skóre v pavouku.</p>
                    ) : (
                        <div className="match-log-list">
                            {localMatch.matchLog?.map((log, idx) => {
                                const noteMatch = log.match(/^(Hra \d+ - Výhra: .*?)(?:\s*\((.*)\))?$/);
                                const baseText = noteMatch ? noteMatch[1].trim() : log;
                                const noteText = noteMatch && noteMatch[2] ? noteMatch[2] : '';

                                return (
                                    <div key={idx} className="log-entry log-entry-row">
                                        <span className="log-entry-base">{baseText}</span>
                                        {isAdmin ? (
                                            <input
                                                type="text"
                                                className="form-input log-input-sm"
                                                placeholder="Přidat poznámku k zápasu..."
                                                value={noteText}
                                                onChange={(e) => handleNoteChange(idx, baseText, e.target.value)}
                                            />
                                        ) : (
                                            noteText && <span className="log-note-text">({noteText})</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {isSeriesOver && (
                        <div className="match-ended-banner">
                            <FaFlagCheckered className="icon" /> Zápas skončil.
                        </div>
                    )}
                </div>

                {isAdmin && (
                    <div className="modal-footer">
                        <button className="btn-submit" onClick={handleSave}>Uložit změny</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MatchModal;