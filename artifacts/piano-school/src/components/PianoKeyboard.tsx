import { useState, useEffect, useRef, useCallback } from "react";

const NOTES = [
  { note: "C4", freq: 261.63, type: "white" },
  { note: "C#4", freq: 277.18, type: "black" },
  { note: "D4", freq: 293.66, type: "white" },
  { note: "D#4", freq: 311.13, type: "black" },
  { note: "E4", freq: 329.63, type: "white" },
  { note: "F4", freq: 349.23, type: "white" },
  { note: "F#4", freq: 369.99, type: "black" },
  { note: "G4", freq: 392.00, type: "white" },
  { note: "G#4", freq: 415.30, type: "black" },
  { note: "A4", freq: 440.00, type: "white" },
  { note: "A#4", freq: 466.16, type: "black" },
  { note: "B4", freq: 493.88, type: "white" },
  { note: "C5", freq: 523.25, type: "white" },
];

export function PianoKeyboard() {
  const [activeNotes, setActiveNotes] = useState<Set<string>>(new Set());
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<Map<string, OscillatorNode>>(new Map());
  const gainNodesRef = useRef<Map<string, GainNode>>(new Map());

  useEffect(() => {
    // Initialize AudioContext on first user interaction to comply with browser policies
    const initAudio = () => {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
    };
    window.addEventListener('click', initAudio, { once: true });
    window.addEventListener('keydown', initAudio, { once: true });
    
    return () => {
      audioCtxRef.current?.close();
    };
  }, []);

  const playNote = useCallback((note: string, freq: number) => {
    if (!audioCtxRef.current || audioCtxRef.current.state === "suspended") {
      audioCtxRef.current?.resume();
    }
    
    if (!audioCtxRef.current) return;
    
    if (oscillatorsRef.current.has(note)) return; // Already playing

    const osc = audioCtxRef.current.createOscillator();
    const gainNode = audioCtxRef.current.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
    
    // Attack
    gainNode.gain.setValueAtTime(0, audioCtxRef.current.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.5, audioCtxRef.current.currentTime + 0.05);

    osc.connect(gainNode);
    gainNode.connect(audioCtxRef.current.destination);

    osc.start();

    oscillatorsRef.current.set(note, osc);
    gainNodesRef.current.set(note, gainNode);
    
    setActiveNotes((prev) => {
      const next = new Set(prev);
      next.add(note);
      return next;
    });
  }, []);

  const stopNote = useCallback((note: string) => {
    if (!audioCtxRef.current) return;
    
    const osc = oscillatorsRef.current.get(note);
    const gainNode = gainNodesRef.current.get(note);

    if (osc && gainNode) {
      // Release
      gainNode.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.3);
      osc.stop(audioCtxRef.current.currentTime + 0.3);
      
      oscillatorsRef.current.delete(note);
      
      setTimeout(() => {
        gainNode.disconnect();
      }, 300);
    }

    setActiveNotes((prev) => {
      const next = new Set(prev);
      next.delete(note);
      return next;
    });
  }, []);

  return (
    <div className="relative flex justify-center py-8 overflow-hidden select-none">
      <div className="relative flex shadow-2xl rounded-b-md overflow-hidden bg-ink-2 p-2 border-t-8 border-burgundy">
        {NOTES.map(({ note, freq, type }, i) => {
          const isActive = activeNotes.has(note);
          
          if (type === "white") {
            return (
              <div
                key={note}
                onMouseDown={() => playNote(note, freq)}
                onMouseUp={() => stopNote(note)}
                onMouseLeave={() => stopNote(note)}
                onTouchStart={(e) => { e.preventDefault(); playNote(note, freq); }}
                onTouchEnd={(e) => { e.preventDefault(); stopNote(note); }}
                className={`relative w-10 sm:w-12 h-40 sm:h-48 border border-gray-300 rounded-b-sm cursor-pointer transition-colors duration-75 flex flex-col justify-end pb-4 items-center ${
                  isActive ? "bg-gray-200" : "bg-white hover:bg-gray-50"
                }`}
                style={{ zIndex: 1 }}
              >
                <span className="text-gray-400 font-mono text-[10px] pointer-events-none">
                  {note.replace(/\d/, '')}
                </span>
              </div>
            );
          } else {
            return (
              <div
                key={note}
                onMouseDown={() => playNote(note, freq)}
                onMouseUp={() => stopNote(note)}
                onMouseLeave={() => stopNote(note)}
                onTouchStart={(e) => { e.preventDefault(); playNote(note, freq); }}
                onTouchEnd={(e) => { e.preventDefault(); stopNote(note); }}
                className={`absolute w-6 sm:w-8 h-24 sm:h-28 bg-ink rounded-b-sm cursor-pointer border border-black/50 shadow-inner transition-colors duration-75 flex flex-col justify-end pb-2 items-center ${
                  isActive ? "bg-gray-800" : "bg-ink hover:bg-gray-900"
                }`}
                style={{
                  // Position black keys precisely based on index
                  left: `calc(${NOTES.slice(0, i).filter(n => n.type === 'white').length} * (2.5rem) - 0.75rem)`,
                  marginLeft: '0.5rem', // padding offset
                  zIndex: 2,
                }}
              >
              </div>
            );
          }
        })}
      </div>
    </div>
  );
}