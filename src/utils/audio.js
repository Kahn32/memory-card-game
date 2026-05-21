// Simple synthesizer for game sounds using native Web Audio API
// This avoids CORS issues and missing files!

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

export const playSound = (type) => {
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  const now = audioCtx.currentTime;

  if (type === 'flip') {
    // A quick, low 'thwump' sound
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(300, now);
    oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.1);
    gainNode.gain.setValueAtTime(0.5, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
    oscillator.start(now);
    oscillator.stop(now + 0.1);
  } else if (type === 'match') {
    // A happy double-beep 'ding-ding'
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(440, now); // A4
    oscillator.frequency.setValueAtTime(554.37, now + 0.1); // C#5
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.5, now + 0.05);
    gainNode.gain.linearRampToValueAtTime(0, now + 0.1);
    gainNode.gain.linearRampToValueAtTime(0.5, now + 0.15);
    gainNode.gain.linearRampToValueAtTime(0, now + 0.3);
    oscillator.start(now);
    oscillator.stop(now + 0.3);
  } else if (type === 'win') {
    // A triumphant arpeggio
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(261.63, now); // C4
    oscillator.frequency.setValueAtTime(329.63, now + 0.1); // E4
    oscillator.frequency.setValueAtTime(392.00, now + 0.2); // G4
    oscillator.frequency.setValueAtTime(523.25, now + 0.3); // C5
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05);
    gainNode.gain.setValueAtTime(0.2, now + 0.3);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
    oscillator.start(now);
    oscillator.stop(now + 0.6);
  } else if (type === 'error') {
    // A low 'buzzer' for breaking combo
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(150, now);
    oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.2);
    gainNode.gain.setValueAtTime(0.3, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    oscillator.start(now);
    oscillator.stop(now + 0.2);
  }
};
