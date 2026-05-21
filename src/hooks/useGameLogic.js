import { useState, useEffect } from 'react';
import { THEMES, DIFFICULTY_LEVELS } from '../themes';
import { playSound } from '../utils/audio';

export const useGameLogic = (themeId = 'fruits', difficultyId = 'medium') => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [bestScore, setBestScore] = useState(null);
  const [combo, setCombo] = useState(0);

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const initializeGame = () => {
    // Generate pairs based on theme and difficulty
    const numPairs = DIFFICULTY_LEVELS[difficultyId].pairs;
    const baseEmojis = THEMES[themeId].emojis.slice(0, numPairs);
    const cardValues = [...baseEmojis, ...baseEmojis];
    
    const shuffled = shuffleArray(cardValues);

    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    
    setCards(finalCards);
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setMatchedCards([]);
    setFlippedCards([]);
    setCombo(0);

    // Load best score for this specific difficulty
    const savedBest = localStorage.getItem(`bestScore_${difficultyId}`);
    setBestScore(savedBest ? parseInt(savedBest) : null);
  };

  // Re-initialize if theme or difficulty changes
  useEffect(() => {
    initializeGame();
  }, [themeId, difficultyId]);

  const handleCardClick = (card) => {
    if (card.isFlipped || card.isMatched || isLocked || flippedCards.length === 2) {
      return;
    }

    // Play flip sound
    playSound('flip');

    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return {...c, isFlipped: true};
      } else {
        return c;
      }
    });

    setCards(newCards);
    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setIsLocked(true);
      const firstCard = cards[newFlippedCards[0]];
      
      if (firstCard.value === card.value) {
        setTimeout(() => {
          // Play match sound
          playSound('match');
          
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          setCombo((prev) => prev + 1);
          setScore((prev) => prev + (100 * (combo + 1))); // Arcade points with combo multiplier!
          
          setCards((prev) =>  
            prev.map((c) => {
              if (c.id === card.id || c.id === firstCard.id) {
                return { ...c, isMatched: true};
              } else {
                return c;
              }
          }));
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        // Combo broken
        if (combo >= 2) playSound('error');
        setCombo(0);
        
        setTimeout(() => {
          const flippedBackCard = newCards.map((c) => {
            if (newFlippedCards.includes(c.id)) {
              return { ...c, isFlipped: false};
            }  else {
              return c;
            }
          });
        
          setCards(flippedBackCard);
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
      setMoves((prev) => prev+1);
    }
  };

  const isGameComplete = cards.length > 0 && matchedCards.length === cards.length;

  useEffect(() => {
    if (isGameComplete) {
      // Play win sound
      playSound('win');

      // Save best score
      if (!bestScore || moves < bestScore) {
        localStorage.setItem(`bestScore_${difficultyId}`, moves);
        setBestScore(moves);
      }
    }
  }, [isGameComplete]);

  return { cards, score, moves, bestScore, combo, isGameComplete, initializeGame, handleCardClick }
}