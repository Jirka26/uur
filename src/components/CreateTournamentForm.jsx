import { useState } from 'react';
import { FaDownload, FaUpload, FaRandom, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { generateBracket } from '../utils/tournamentHelpers';

const CreateTournamentForm = ({ onSave }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [teamCount, setTeamCount] = useState(4);
    const [format, setFormat] = useState(5);

    const [teams, setTeams] = useState([
        { name: '', players: ['', '', '', '', ''] },
        { name: '', players: ['', '', '', '', ''] },
        { name: '', players: ['', '', '', '', ''] },
        { name: '', players: ['', '', '', '', ''] }
    ]);

    const [expandedTeams, setExpandedTeams] = useState({});
    const roles = ['Top', 'Jungle', 'Mid', 'ADC', 'Support'];

    const handleTeamCountChange = (e) => {
        const count = parseInt(e.target.value);
        setTeamCount(count);
        adjustTeamsLength(count, teams);
    };

    const adjustTeamsLength = (count, currentTeams) => {
        const updatedTeams = [...currentTeams];
        if (count > updatedTeams.length) {
            for (let i = updatedTeams.length; i < count; i++) {
                updatedTeams.push({ name: '', players: ['', '', '', '', ''] });
            }
            setTeams(updatedTeams);
        } else {
            setTeams(updatedTeams.slice(0, count));
        }
    };

    const handleTeamNameChange = (index, value) => {
        const updatedTeams = [...teams];
        updatedTeams[index].name = value;
        setTeams(updatedTeams);
    };

    const handlePlayerChange = (teamIndex, playerIndex, value) => {
        const updatedTeams = [...teams];
        updatedTeams[teamIndex].players[playerIndex] = value;
        setTeams(updatedTeams);
    };

    const handleShuffleTeams = () => {
        const shuffled = [...teams];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        setTeams(shuffled);
    };

    const toggleTeamExpand = (index) => {
        setExpandedTeams(prev => ({ ...prev, [index]: !prev[index] }));
    };

    const handleExportJSON = () => {
        const jsonString = JSON.stringify(teams, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `${name.trim().toLowerCase().replace(/\s+/g, '_') || 'leaguetree'}_tymy.json`;
        document.body.appendChild(a);
        a.click();

        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImportJSON = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedData = JSON.parse(event.target.result);

                if (!Array.isArray(importedData)) {
                    alert('Chyba: Nahrávaný soubor musí obsahovat pole objektů.');
                    return;
                }

                const validatedTeams = importedData.map((team, idx) => ({
                    name: team.name || `Tým ${idx + 1}`,
                    players: Array.isArray(team.players) && team.players.length === 5
                        ? team.players
                        : ['', '', '', '', '']
                }));

                const count = validatedTeams.length;
                if (![2, 4, 8, 16].includes(count)) {
                    alert(`Chyba: Soubor obsahuje ${count} týmů. Povolený počet je pouze 2, 4, 8 nebo 16.`);
                    return;
                }

                setTeams(validatedTeams);
                setTeamCount(count);
                alert(`Soupisky byly úspěšně načteny! Počet naimportovaných týmů: ${count}.`);
            } catch (err) {
                alert('Chyba: Nepodařilo se zpracovat JSON. Zkontrolujte validitu souboru.');
            }
        };

        reader.readAsText(file);
        e.target.value = '';
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() === '') return;

        const newTournament = {
            id: Date.now().toString(),
            name: name,
            description: description || 'Vlastní turnaj',
            format: format,
            rounds: generateBracket(teams)
        };

        onSave(newTournament);
    };

    return (
        <form onSubmit={handleSubmit} className="create-form">
            <h3 className="form-section-title">Nové nastavení</h3>
            <input
                type="text"
                placeholder="Název turnaje (např. Víkendový Clash)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="form-input"
            />
            <input
                type="text"
                placeholder="Krátký popis (volitelné)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-input"
            />

            <div className="form-grid-2">
                <div>
                    <label className="form-label">Počet týmů</label>
                    <select className="form-select w-100" value={teamCount} onChange={handleTeamCountChange}>
                        <option value={2}>2 týmy (Jen Finále)</option>
                        <option value={4}>4 týmy (Od Semifinále)</option>
                        <option value={8}>8 týmů (Od Čtvrtfinále)</option>
                        <option value={16}>16 týmů (Od Osmifinále)</option>
                    </select>
                </div>

                <div>
                    <label className="form-label">Formát zápasů</label>
                    <select className="form-select w-100" value={format} onChange={(e) => setFormat(parseInt(e.target.value))}>
                        <option value={1}>Best of 1 (1 výhra)</option>
                        <option value={3}>Best of 3 (2 výhry)</option>
                        <option value={5}>Best of 5 (3 výhry)</option>
                    </select>
                </div>
            </div>

            <div className="form-json-actions">
                <span className="json-actions-label">Záloha soupisek:</span>
                <div className="json-buttons-group">
                    <button type="button" className="btn-json-export" onClick={handleExportJSON}>
                        <FaDownload className="icon" /> Exportovat .json
                    </button>

                    <label className="file-input-label">
                        <FaUpload className="icon" /> Importovat .json
                        <input
                            type="file"
                            accept=".json"
                            onChange={handleImportJSON}
                            className="d-none"
                        />
                    </label>
                </div>
            </div>

            <h4 className="form-subtitle">
                Zadejte {teamCount} {teamCount < 5 ? 'účastníky' : 'účastníků'}:
            </h4>

            <div className="teams-grid">
                {teams.map((team, index) => (
                    <div className="team-input-group" key={index}>
                        <div className="team-input-header">
                            <input
                                type="text"
                                placeholder={`Tým ${index + 1}`}
                                value={team.name}
                                onChange={(e) => handleTeamNameChange(index, e.target.value)}
                                className="form-input flex-1"
                            />
                            <button
                                type="button"
                                className="btn-collapse"
                                onClick={() => toggleTeamExpand(index)}
                            >
                                {expandedTeams[index] ? <FaChevronUp className="icon-center" /> : <FaChevronDown className="icon-center" />}
                            </button>
                        </div>

                        {expandedTeams[index] && (
                            <div className="team-players-collapse">
                                <span className="team-roster-label">Sestava (volitelné):</span>
                                {roles.map((role, pIndex) => (
                                    <input
                                        key={pIndex}
                                        type="text"
                                        placeholder={role}
                                        value={team.players[pIndex]}
                                        onChange={(e) => handlePlayerChange(index, pIndex, e.target.value)}
                                        className="player-input player-input-sm"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="form-buttons">
                <button type="button" className="btn-shuffle" onClick={handleShuffleTeams}>
                    <FaRandom className="icon" /> Zamíchat týmy
                </button>
                <button type="submit" className="btn-submit">
                    Uložit a vygenerovat pavouka
                </button>
            </div>
        </form>
    );
};

export default CreateTournamentForm;