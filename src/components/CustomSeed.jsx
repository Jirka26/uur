import { useState } from 'react';
import { Seed } from 'react-brackets';
import { FaCalendarAlt } from 'react-icons/fa';

const CustomSeed = ({ seed, roundIndex, seedIndex, changeScore, changeTeamName, onOpenDetail, isAdmin }) => {
    const [isEditing, setIsEditing] = useState(false);

    return (
        <Seed className="seed-wrapper">
            <div
                className="seed-container"
                onClick={() => onOpenDetail(roundIndex, seedIndex, seed)}
            >
                <div className="seed-header">
                    <div></div>
                    {isAdmin ? (
                        <button
                            className="btn-toggle"
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsEditing(!isEditing);
                            }}
                        >
                            {isEditing ? 'Uložit' : 'Upravit'}
                        </button>
                    ) : (
                        <span className="seed-score-label">Skóre</span>
                    )}
                </div>
                <div className="seed-team-row">
                    {isAdmin && isEditing ? (
                        <input
                            className="edit-team-input"
                            value={seed.teams?.[0]?.name || ''}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => changeTeamName(roundIndex, seedIndex, 0, e.target.value)}
                        />
                    ) : (
                        <span>{seed.teams?.[0]?.name || 'TBD'}</span>
                    )}

                    <div>
                        {isAdmin && isEditing && (
                            <button
                                className="btn-score"
                                onClick={(e) => { e.stopPropagation(); changeScore(roundIndex, seedIndex, 0, -1); }}
                            >
                                -
                            </button>
                        )}
                        <strong className="score-number score-top">
                            {seed.teams?.[0]?.score ?? 0}
                        </strong>
                        {isAdmin && isEditing && (
                            <button
                                className="btn-score"
                                onClick={(e) => { e.stopPropagation(); changeScore(roundIndex, seedIndex, 0, 1); }}
                            >
                                +
                            </button>
                        )}
                    </div>
                </div>
                <div className="seed-divider"></div>
                <div className="seed-team-row">
                    {isAdmin && isEditing ? (
                        <input
                            className="edit-team-input"
                            value={seed.teams?.[1]?.name || ''}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => changeTeamName(roundIndex, seedIndex, 1, e.target.value)}
                        />
                    ) : (
                        <span>{seed.teams?.[1]?.name || 'TBD'}</span>
                    )}

                    <div>
                        {isAdmin && isEditing && (
                            <button
                                className="btn-score"
                                onClick={(e) => { e.stopPropagation(); changeScore(roundIndex, seedIndex, 1, -1); }}
                            >
                                -
                            </button>
                        )}
                        <strong className="score-number score-bottom">
                            {seed.teams?.[1]?.score ?? 0}
                        </strong>
                        {isAdmin && isEditing && (
                            <button
                                className="btn-score"
                                onClick={(e) => { e.stopPropagation(); changeScore(roundIndex, seedIndex, 1, 1); }}
                            >
                                +
                            </button>
                        )}
                    </div>
                </div>

                <div className="seed-footer">
                    <FaCalendarAlt className="icon" /> {seed.schedule || 'Termín neurčen'}
                </div>
            </div>
        </Seed>
    );
};

export default CustomSeed;