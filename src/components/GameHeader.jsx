import { THEMES, DIFFICULTY_LEVELS } from '../themes';

export const GameHeader = ({ score, moves, bestScore, combo, onReset, themeId, setThemeId, difficultyId, setDifficultyId }) => {
    return (
        <div className="game-header">
            <h1>Memory Card Game</h1>
            
            {combo > 1 && (
                <div className="combo-display">
                    <span className="combo-text">{combo}x COMBO! 🔥</span>
                </div>
            )}
            
            <div className="controls">
                <select value={themeId} onChange={(e) => setThemeId(e.target.value)} className="theme-select">
                    {Object.entries(THEMES).map(([id, theme]) => (
                        <option key={id} value={id}>{theme.name}</option>
                    ))}
                </select>
                
                <div className="difficulty-buttons">
                    {Object.entries(DIFFICULTY_LEVELS).map(([id, diff]) => (
                        <button 
                            key={id} 
                            className={`diff-btn ${difficultyId === id ? 'active' : ''}`}
                            onClick={() => setDifficultyId(id)}
                        >
                            {diff.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="stats">
                <div className="stat-item">
                    <span className="stat-label">Best:</span>{" "}
                    <span className="stat-value">{bestScore !== null ? bestScore : '-'}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Score:</span>{" "}
                    <span className="stat-value">{score}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Moves:</span>{" "}
                    <span className="stat-value">{moves}</span>
                </div>
            </div>
            <button className="reset-btn" onClick={onReset}> New Game </button>
        </div>
    );
}

export default GameHeader;