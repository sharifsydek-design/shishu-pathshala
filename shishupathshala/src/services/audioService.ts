
let audioContext: AudioContext | null = null;
let voices: SpeechSynthesisVoice[] = [];

export const initAudio = () => {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioContext = new AudioContext();
    }
  }
  
  if (audioContext && audioContext.state === 'suspended') {
    audioContext.resume().catch(err => console.error("Audio resume failed", err));
  }
  
  // Pre-load voices
  if ('speechSynthesis' in window) {
      const loadVoices = () => {
          voices = window.speechSynthesis.getVoices();
      };
      
      loadVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
          window.speechSynthesis.onvoiceschanged = loadVoices;
      }
  }
};

export const playSound = (type: 'click' | 'success' | 'wrong' | 'pop' | 'snap' | 'cartoon' | 'boing') => {
  initAudio(); // Ensure context exists

  if (!audioContext) return;

  try {
    const ctx = audioContext;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'click' || type === 'snap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'pop') {
       osc.type = 'sine';
       osc.frequency.setValueAtTime(600, now);
       gain.gain.setValueAtTime(0.1, now);
       gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
       osc.start(now);
       osc.stop(now + 0.1);
    } else if (type === 'cartoon' || type === 'boing') {
       // Boing effect
       osc.type = 'triangle';
       osc.frequency.setValueAtTime(150, now);
       osc.frequency.linearRampToValueAtTime(300, now + 0.1);
       osc.frequency.linearRampToValueAtTime(150, now + 0.2);
       osc.frequency.linearRampToValueAtTime(300, now + 0.3);
       
       gain.gain.setValueAtTime(0.3, now);
       gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
       osc.start(now);
       osc.stop(now + 0.5);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.linearRampToValueAtTime(600, now + 0.1);
      osc.frequency.linearRampToValueAtTime(1000, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.linearRampToValueAtTime(100, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (e) {
    console.error("Audio play failed", e);
  }
};

export const speak = (text: string, lang: 'bn-BD' | 'en-US' = 'bn-BD') => {
  if (!('speechSynthesis' in window)) return;

  // Initialize audio context/voices if needed
  if (voices.length === 0) {
      voices = window.speechSynthesis.getVoices();
  }

  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  utterance.pitch = 1.1;

  // Robust Voice Selection Logic
  let voice = null;

  if (lang === 'bn-BD') {
      // 1. Try exact match for Bangladesh Bengali
      voice = voices.find(v => v.lang === 'bn-BD');
      
      // 2. Try Indian Bengali (very common on devices)
      if (!voice) voice = voices.find(v => v.lang === 'bn-IN');
      
      // 3. Try any voice with 'Bangla' or 'Bengali' in the name
      if (!voice) voice = voices.find(v => v.name.includes('Bangla') || v.name.includes('Bengali'));
      
      // 4. Try generic 'bn' code
      if (!voice) voice = voices.find(v => v.lang.startsWith('bn'));
  } else {
      // For English
      voice = voices.find(v => v.lang === 'en-US') || voices.find(v => v.lang.startsWith('en'));
  }
  
  if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang; // Ensure lang matches the voice
  } else {
      // Fallback: Set lang property and hope the browser handles it default
      utterance.lang = lang; 
  }

  window.speechSynthesis.speak(utterance);
};
