// Utility function to play a subtle click sound
export function playClickSound() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  try {
    // Create a simple beep using Web Audio API
    const audioContextConstructor = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!audioContextConstructor) return;

    const audioContext = new audioContextConstructor();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Subtle click: short duration, high frequency
    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    // Very short duration (50ms)
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.05);
  } catch (error) {
    // Silently fail if Web Audio API is not available or blocked
    console.debug("Click sound unavailable:", error);
  }
}

