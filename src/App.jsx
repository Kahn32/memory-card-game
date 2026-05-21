import { useState } from 'react';
import GameHeader from "./components/GameHeader";
import { Card } from "./components/Card";
import { useGameLogic } from "./hooks/useGameLogic"; 
import { WinMessage } from "./components/WinMessage";

function App() {
  const [themeId, setThemeId] = useState('fruits');
  const [difficultyId, setDifficultyId] = useState('medium');
  
  const {cards, score, moves, bestScore, combo, handleCardClick, initializeGame, isGameComplete} = useGameLogic(themeId, difficultyId);
  
  return (
    <div className="app">
      <GameHeader 
        score={score} 
        moves={moves} 
        bestScore={bestScore}
        combo={combo}
        onReset={initializeGame} 
        themeId={themeId}
        setThemeId={setThemeId}
        difficultyId={difficultyId}
        setDifficultyId={setDifficultyId}
      />
      {isGameComplete && <WinMessage moves={moves} bestScore={bestScore} /> }
     
      <div className={`cards-grid ${difficultyId}`}>
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={() => handleCardClick(card)} />
        ))}
      </div>
      
    </div>
  )
}

export default App;