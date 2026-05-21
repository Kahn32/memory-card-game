import Confetti from 'react-confetti';

export const WinMessage = ({ moves, bestScore }) => {
    return (
        <div className="win-message">
            <Confetti width={window.innerWidth} height={window.innerHeight} recycle={false} numberOfPieces={500} />
            <h2>Congratulations!</h2>
            <p>You completed the game in {moves} moves!</p>
            {moves <= bestScore && <p className="new-best">🎉 New Best Score! 🎉</p>}
        </div>
    );
};