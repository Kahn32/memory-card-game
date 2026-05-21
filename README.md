# React Memory Card Game 🃏

A modern, arcade-style memory card game built with React. Test your memory, build up your combo multipliers, and try to set a new high score!

## Features ✨

- **Arcade Combo System**: Match cards consecutively without mistakes to build your combo multiplier (2x, 3x, etc.) for massive score boosts.
- **Dynamic Difficulty**: Choose between Easy (8 cards), Medium (16 cards), and Hard (24 cards). The grid automatically resizes for the perfect layout.
- **Unlockable Themes**: Swap your deck between Fruits 🍎, Animals 🐶, and Flags 🏁.
- **Persistent High Scores**: Your best moves and highest scores are automatically saved in your browser's local storage.
- **Synthesized Audio**: Features custom-built, zero-latency sound effects using the native Web Audio API (no external sound files required!).
- **Winning Animations**: Complete the board to trigger a satisfying confetti explosion.

## Tech Stack 🛠

- React (Vite)
- Vanilla CSS (Responsive Grid & Animations)
- Web Audio API (Sound synthesis)
- `react-confetti` (Winning effects)

## Getting Started 🚀

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server:**
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## How to Play 🎮

- Click any two cards to flip them over.
- If the emojis match, you score points!
- **Pro Tip:** Keep matching cards without making a mistake to build your combo multiplier. A single mistake breaks the combo back to 1x.
- Try to clear the board in as few moves as possible to set a new High Score!
