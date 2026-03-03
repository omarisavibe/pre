import React, { useEffect, useState, useRef } from 'react';
import { socket } from '../lib/socket';
import { motion, AnimatePresence } from 'framer-motion';

export default function AudienceView() {
  const [state, setState] = useState<any>(null);
  const [voted, setVoted] = useState<Record<string, boolean>>({});

  // Bicycle drawing
  const bicycleCanvasRef = useRef<HTMLCanvasElement>(null);
  const [bicycleSubmitted, setBicycleSubmitted] = useState(false);
  const [isBicycleDrawing, setIsBicycleDrawing] = useState(false);
  const lastBicyclePoint = useRef<{ x: number; y: number } | null>(null);

  // Candle solution
  const [candleSolution, setCandleSolution] = useState('');
  const [candleSubmitted, setCandleSubmitted] = useState(false);

  // Invention pitch
  const [inventionPitch, setInventionPitch] = useState('');
  const [pitchSubmitted, setPitchSubmitted] = useState(false);
  const [votedPitch, setVotedPitch] = useState(false);

  // Lily pad
  const [lilyAnswer, setLilyAnswer] = useState('');
  const [lilySubmitted, setLilySubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  // Nine-dot
  const nineDotCanvasRef = useRef<HTMLCanvasElement>(null);
  const [nineDotLines, setNineDotLines] = useState<{ x1: number; y1: number; x2: number; y2: number }[]>([]);
  const [nineDotSuccess, setNineDotSuccess] = useState(false);
  const isNineDotDrawing = useRef(false);
  const lastNineDotPoint = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    socket.on('stateUpdate', (newState: any) => setState(newState));
    return () => { socket.off('stateUpdate'); };
  }, []);

  // Lily pad timer
  useEffect(() => {
    if (!state?.lilyPadTimerEnd) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((state.lilyPadTimerEnd - Date.now()) / 1000));
      setTimeLeft(left);
    };
    tick();
    const interval = setInterval(tick, 200);
    return () => clearInterval(interval);
  }, [state?.lilyPadTimerEnd]);

  if (!state) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-950 text-white">
        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }}>
          Connecting to presentation...
        </motion.div>
      </div>
    );
  }

  const handleVote = (pollId: string, option: string) => {
    if (!voted[pollId]) {
      socket.emit('vote', { pollId, option });
      setVoted(prev => ({ ...prev, [pollId]: true }));
    }
  };

  // ── Bicycle Drawing Handlers ───────────────────────────────────────────
  const getBicyclePoint = (e: React.TouchEvent | React.MouseEvent) => {
    const canvas = bicycleCanvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ('touches' in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: ((e as React.MouseEvent).clientX - rect.left) * scaleX,
      y: ((e as React.MouseEvent).clientY - rect.top) * scaleY,
    };
  };

  const startBicycleDrawing = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    const pt = getBicyclePoint(e);
    if (!pt) return;
    setIsBicycleDrawing(true);
    lastBicyclePoint.current = pt;
  };

  const continueBicycleDrawing = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    if (!isBicycleDrawing || !lastBicyclePoint.current) return;
    const canvas = bicycleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getBicyclePoint(e);
    if (!pt) return;
    ctx.strokeStyle = '#1e1b4b';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastBicyclePoint.current.x, lastBicyclePoint.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    lastBicyclePoint.current = pt;
  };

  const stopBicycleDrawing = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    setIsBicycleDrawing(false);
    lastBicyclePoint.current = null;
  };

  const clearBicycleCanvas = () => {
    const canvas = bicycleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const submitBicycleDrawing = () => {
    const canvas = bicycleCanvasRef.current;
    if (!canvas || bicycleSubmitted) return;
    const dataUrl = canvas.toDataURL('image/png');
    socket.emit('submitBicycleDrawing', dataUrl);
    setBicycleSubmitted(true);
  };

  // ── Nine-Dot Handlers ────────────────────────────────────────────────
  const getNineDotPoint = (e: React.TouchEvent | React.MouseEvent) => {
    const canvas = nineDotCanvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
    }
    return { x: (e as React.MouseEvent).clientX - rect.left, y: (e as React.MouseEvent).clientY - rect.top };
  };

  const startNineDot = (e: React.TouchEvent | React.MouseEvent) => {
    if (nineDotLines.length >= 4 || nineDotSuccess) return;
    const pt = getNineDotPoint(e);
    if (!pt) return;
    isNineDotDrawing.current = true;
    if (nineDotLines.length > 0) {
      const last = nineDotLines[nineDotLines.length - 1];
      lastNineDotPoint.current = { x: last.x2, y: last.y2 };
    } else {
      lastNineDotPoint.current = pt;
    }
  };

  const drawNineDot = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isNineDotDrawing.current || !lastNineDotPoint.current) return;
    const canvas = nineDotCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getNineDotPoint(e);
    if (!pt) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    nineDotLines.forEach(line => {
      ctx.beginPath(); ctx.moveTo(line.x1, line.y1); ctx.lineTo(line.x2, line.y2); ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(lastNineDotPoint.current.x, lastNineDotPoint.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const stopNineDot = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isNineDotDrawing.current || !lastNineDotPoint.current) return;
    isNineDotDrawing.current = false;
    const pt = getNineDotPoint(e);
    if (!pt) return;
    const newLine = { x1: lastNineDotPoint.current.x, y1: lastNineDotPoint.current.y, x2: pt.x, y2: pt.y };
    const newLines = [...nineDotLines, newLine];
    setNineDotLines(newLines);
    lastNineDotPoint.current = null;
    if (newLines.length === 4) {
      socket.emit('nineDotSuccess');
      setNineDotSuccess(true);
    }
  };

  const clearNineDot = () => {
    setNineDotLines([]);
    setNineDotSuccess(false);
    const canvas = nineDotCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // ── Content Renderer ────────────────────────────────────────────────────
  const renderContent = () => {
    switch (state.slide) {

      // TITLE
      case 'title':
        return (
          <div className="text-center space-y-4">
            <div className="text-6xl">🧠</div>
            <h1 className="text-2xl font-bold">Welcome!</h1>
            <p className="text-zinc-400">Chapter 7.1 — Thinking & Cognition</p>
            <p className="text-zinc-500 text-sm">The presentation will begin shortly. Look up at the screen!</p>
          </div>
        );

      // BICYCLE
      case 'bicycle':
        return (
          <div className="w-full max-w-sm space-y-4">
            <h2 className="text-xl font-bold text-center">Draw a Bicycle!</h2>
            <p className="text-zinc-400 text-sm text-center">From memory — as accurately as you can. Every part.</p>

            {!bicycleSubmitted ? (
              <>
                <div className="rounded-2xl overflow-hidden border-4 border-indigo-500/40 bg-white touch-none"
                  style={{ height: 280 }}>
                  <canvas
                    ref={bicycleCanvasRef}
                    width={350} height={280}
                    className="w-full h-full"
                    style={{ background: 'white' }}
                    onMouseDown={startBicycleDrawing}
                    onMouseMove={continueBicycleDrawing}
                    onMouseUp={stopBicycleDrawing}
                    onMouseLeave={stopBicycleDrawing}
                    onTouchStart={startBicycleDrawing}
                    onTouchMove={continueBicycleDrawing}
                    onTouchEnd={stopBicycleDrawing}
                  />
                </div>
                <div className="flex gap-3">
                  <button onClick={clearBicycleCanvas}
                    className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-medium transition-colors">
                    🗑 Clear
                  </button>
                  <button onClick={submitBicycleDrawing}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold transition-colors">
                    Submit Drawing
                  </button>
                </div>
              </>
            ) : (
              <div className="p-5 bg-emerald-900/30 rounded-2xl border border-emerald-500/30 text-center">
                <p className="text-3xl mb-2">✓</p>
                <p className="text-emerald-400 font-bold">Drawing submitted!</p>
                <p className="text-zinc-400 text-sm mt-2">Look at the big screen. The presenter may feature yours!</p>
              </div>
            )}
          </div>
        );

      // SENSORY
      case 'sensory':
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">Sensory Imagery Tests</h2>

            {/* Duck-Rabbit Vote */}
            {!voted['duckRabbit'] ? (
              <div className="space-y-3">
                <p className="text-zinc-300 text-center">The duck-rabbit on screen — what do you see <em>first?</em></p>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => handleVote('duckRabbit', 'duck')}
                    className="py-5 bg-blue-700/30 hover:bg-blue-600/40 border border-blue-500/30 rounded-2xl font-bold text-2xl transition-colors">
                    🦆
                    <p className="text-sm text-blue-300 mt-1">Duck</p>
                  </button>
                  <button onClick={() => handleVote('duckRabbit', 'rabbit')}
                    className="py-5 bg-purple-700/30 hover:bg-purple-600/40 border border-purple-500/30 rounded-2xl font-bold text-2xl transition-colors">
                    🐰
                    <p className="text-sm text-purple-300 mt-1">Rabbit</p>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-zinc-800/50 rounded-xl text-emerald-400 font-medium text-center">
                ✓ Vote recorded!
              </div>
            )}

            <div className="border-t border-zinc-800 pt-4">
              {/* Brainstorm/Green Needle Vote */}
              {!voted['brainstorm'] ? (
                <div className="space-y-3">
                  <p className="text-zinc-300 text-center text-sm">Listen to the audio on the big screen. What word do you hear?</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => { socket.emit('vote', { pollId: 'brainstorm', option: 'brainstorm' }); setVoted(p => ({ ...p, brainstorm: true })); }}
                      className="py-4 bg-indigo-700/30 hover:bg-indigo-600/40 border border-indigo-500/30 rounded-2xl text-sm font-bold text-indigo-300 transition-colors">
                      Brainstorm
                    </button>
                    <button onClick={() => { socket.emit('vote', { pollId: 'brainstorm', option: 'greenNeedle' }); setVoted(p => ({ ...p, brainstorm: true })); }}
                      className="py-4 bg-emerald-700/30 hover:bg-emerald-600/40 border border-emerald-500/30 rounded-2xl text-sm font-bold text-emerald-300 transition-colors">
                      Green Needle
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-zinc-800/50 rounded-xl text-emerald-400 font-medium text-center text-sm">
                  ✓ Vote recorded — watch the big screen for the twist!
                </div>
              )}
            </div>
          </div>
        );

      // MENTAL IMAGES
      case 'mental-images':
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">Mental Rotation</h2>
            <p className="text-zinc-300 text-center">Look at the two rotating shapes on the big screen. Are they the same object (just rotated) or different?</p>
            <div className="flex justify-center gap-6 py-4">
              <div className="w-20 h-20 bg-indigo-500 rounded-xl flex items-center justify-center text-3xl font-black text-white transform rotate-12">L</div>
              <div className="w-20 h-20 bg-indigo-500 rounded-xl flex items-center justify-center text-3xl font-black text-white transform -rotate-45 -scale-x-100">L</div>
            </div>
            {!voted['rotation'] ? (
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => handleVote('rotation', 'same')}
                  className="py-5 bg-emerald-700/30 hover:bg-emerald-600/40 border border-emerald-500/30 rounded-2xl font-bold text-emerald-300 transition-colors">
                  ✓ Same
                </button>
                <button onClick={() => handleVote('rotation', 'different')}
                  className="py-5 bg-rose-700/30 hover:bg-rose-600/40 border border-rose-500/30 rounded-2xl font-bold text-rose-300 transition-colors">
                  ✗ Different
                </button>
              </div>
            ) : (
              <div className="p-4 bg-zinc-800/50 rounded-xl text-emerald-400 font-medium text-center">
                ✓ Vote recorded! Look at the big screen.
              </div>
            )}
          </div>
        );

      // CHEESE PUZZLE
      case 'cheese':
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">🧀 Cheese Puzzle</h2>
            <p className="text-zinc-300 text-center">3 straight cuts through a solid cube of cheese. Maximum number of pieces?</p>
            {!voted['cheese'] ? (
              <div className="grid grid-cols-2 gap-3">
                {['6', '7', '8', 'Other'].map(opt => (
                  <button key={opt} onClick={() => handleVote('cheese', opt === 'Other' ? 'other' : opt)}
                    className="py-5 bg-indigo-700/30 hover:bg-indigo-600/40 border border-indigo-500/30 rounded-2xl font-bold text-xl text-indigo-300 transition-colors">
                    {opt === 'Other' ? '🤔 Other' : opt}
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-zinc-800/50 rounded-xl text-emerald-400 font-medium text-center">
                ✓ Answer locked in! Look at the big screen for the reveal.
              </div>
            )}
          </div>
        );

      // CONCEPTS
      case 'concepts':
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">Fuzzy Concepts</h2>
            <p className="text-zinc-300 text-center">What color is this?</p>
            <div className="w-full h-28 rounded-2xl border-4 border-white/10" style={{ backgroundColor: '#008080' }} />
            {!voted['color'] ? (
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => handleVote('color', 'blue')}
                  className="py-5 bg-blue-700/30 hover:bg-blue-600/40 border border-blue-500/30 rounded-2xl font-bold text-blue-300 transition-colors">
                  🔵 Blue
                </button>
                <button onClick={() => handleVote('color', 'green')}
                  className="py-5 bg-emerald-700/30 hover:bg-emerald-600/40 border border-emerald-500/30 rounded-2xl font-bold text-emerald-300 transition-colors">
                  🟢 Green
                </button>
              </div>
            ) : (
              <div className="p-4 bg-zinc-800/50 rounded-xl text-emerald-400 font-medium text-center">
                ✓ Voted! The answer reveals the fuzzy nature of natural concepts.
              </div>
            )}
          </div>
        );

      // PROBLEM SOLVING (passive)
      case 'problem-solving':
        return (
          <div className="text-center space-y-4">
            <div className="text-5xl">💡</div>
            <h2 className="text-xl font-bold">Problem Solving</h2>
            <p className="text-zinc-400 text-sm">Follow along on the big screen. The Lily Pad Challenge is coming up next!</p>
          </div>
        );

      // LILY PAD
      case 'lily-pad': {
        const isActive = state.lilyPadTimerEnd && Date.now() < state.lilyPadTimerEnd;
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">🌿 Lily Pad Challenge</h2>
            <div className="bg-emerald-900/20 rounded-2xl border border-emerald-500/20 p-5">
              <p className="text-zinc-200 text-sm leading-relaxed">
                A lily pad doubles every day. It covers a pond in <strong className="text-emerald-300">48 days</strong>. On what day is the pond <strong className="text-white">half covered?</strong>
              </p>
            </div>

            {isActive && (
              <motion.div key={timeLeft} initial={{ scale: 1.15 }} animate={{ scale: 1 }}
                className="text-center">
                <div className={`text-8xl font-black ${(timeLeft || 0) <= 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {timeLeft}
                </div>
                <p className="text-zinc-500 text-sm">seconds left</p>
              </motion.div>
            )}

            {!lilySubmitted ? (
              <div className="space-y-3">
                <input
                  type="number"
                  value={lilyAnswer}
                  onChange={e => setLilyAnswer(e.target.value)}
                  placeholder="Day number..."
                  className="w-full px-5 py-4 bg-zinc-900 border border-zinc-700 rounded-2xl text-white text-2xl text-center font-bold focus:outline-none focus:border-emerald-500"
                />
                <button
                  onClick={() => {
                    if (lilyAnswer.trim()) {
                      socket.emit('lilyPadAnswer', lilyAnswer.trim());
                      setLilySubmitted(true);
                    }
                  }}
                  disabled={!lilyAnswer.trim()}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 rounded-2xl font-bold text-lg transition-colors"
                >
                  Lock In Answer
                </button>
              </div>
            ) : (
              <div className="p-5 bg-zinc-800/50 rounded-2xl text-emerald-400 font-medium text-center">
                <p className="text-2xl mb-1">✓</p>
                <p>Day {lilyAnswer} locked in!</p>
                <p className="text-zinc-500 text-sm mt-1">Look at the big screen for the reveal.</p>
              </div>
            )}
          </div>
        );
      }

      // NINE-DOT
      case 'nine-dot':
        return (
          <div className="w-full max-w-sm space-y-4 flex flex-col items-center">
            <h2 className="text-xl font-bold text-center">Nine-Dot Problem</h2>
            <p className="text-zinc-400 text-sm text-center">Connect all 9 dots with 4 straight lines without lifting your finger.</p>

            <div className="relative w-[280px] h-[280px] bg-zinc-900 rounded-2xl border border-zinc-800">
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 p-10 pointer-events-none">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]" />
                  </div>
                ))}
              </div>
              <canvas
                ref={nineDotCanvasRef}
                width={280} height={280}
                className="absolute inset-0 touch-none cursor-crosshair"
                onMouseDown={startNineDot}
                onMouseMove={drawNineDot}
                onMouseUp={stopNineDot}
                onMouseLeave={stopNineDot}
                onTouchStart={startNineDot}
                onTouchMove={drawNineDot}
                onTouchEnd={stopNineDot}
              />
            </div>

            <div className="flex w-full justify-between items-center">
              <span className="text-zinc-500 font-mono text-sm">Lines: {nineDotLines.length}/4</span>
              <button onClick={clearNineDot} className="px-4 py-2 bg-zinc-800 rounded-lg text-sm hover:bg-zinc-700 transition-colors">
                Clear
              </button>
            </div>

            {nineDotSuccess && (
              <div className="p-3 bg-indigo-900/40 text-indigo-300 rounded-xl text-sm border border-indigo-700/40 text-center">
                Nice try! Look at the screen for the solution. 🔓
              </div>
            )}
          </div>
        );

      // BOX-CANDLE
      case 'box-candle':
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">🕯️ MacGyver Challenge</h2>
            <div className="bg-zinc-800/60 rounded-2xl p-5 text-center">
              <p className="text-zinc-200 text-sm leading-relaxed">
                Attach the candle to the wall so wax won't drip on the table below. You only have: a candle, box of thumbtacks, and matches.
              </p>
              <div className="flex justify-center gap-6 py-4 text-5xl">
                <span>🕯️</span><span>📌</span><span>📦</span>
              </div>
            </div>
            {!candleSubmitted ? (
              <div className="space-y-3">
                <textarea
                  value={candleSolution}
                  onChange={e => setCandleSolution(e.target.value)}
                  placeholder="Describe your exact steps..."
                  rows={4}
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-2xl text-white text-sm focus:outline-none focus:border-rose-500 resize-none"
                />
                <button
                  onClick={() => {
                    if (candleSolution.trim()) {
                      socket.emit('submitCandleSolution', candleSolution.trim());
                      setCandleSubmitted(true);
                    }
                  }}
                  disabled={!candleSolution.trim()}
                  className="w-full py-4 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 rounded-2xl font-bold transition-colors"
                >
                  Submit Solution
                </button>
              </div>
            ) : (
              <div className="p-5 bg-zinc-800/50 rounded-2xl text-emerald-400 font-medium text-center">
                <p className="text-2xl mb-1">✓</p>
                <p>Solution submitted!</p>
                <p className="text-zinc-500 text-sm mt-1">Watch the big screen for the actual solution.</p>
              </div>
            )}
          </div>
        );

      // TWO-STRING
      case 'two-string':
        return (
          <div className="text-center space-y-4">
            <div className="text-5xl">🪢</div>
            <h2 className="text-xl font-bold">Two-String Problem</h2>
            <p className="text-zinc-400 text-sm">Think about it: two strings hang from the ceiling, too far apart to grab both. You have pliers. How do you connect them?</p>
            <p className="text-zinc-600 text-xs italic mt-4">The answer will be revealed on the big screen...</p>
          </div>
        );

      // DECISION MAKING
      case 'decision-making':
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">Availability Heuristic Test</h2>
            <p className="text-zinc-300 text-center">Are there more English words that...</p>
            {!voted['availability'] ? (
              <div className="flex flex-col gap-3">
                <button onClick={() => handleVote('availability', 'startK')}
                  className="py-5 px-5 bg-indigo-700/30 hover:bg-indigo-600/40 border border-indigo-500/30 rounded-2xl font-bold text-indigo-300 text-left transition-colors">
                  Start with the letter K
                  <p className="text-xs text-indigo-500 font-normal mt-1">e.g. King, Kite, Know...</p>
                </button>
                <button onClick={() => handleVote('availability', 'thirdK')}
                  className="py-5 px-5 bg-amber-700/30 hover:bg-amber-600/40 border border-amber-500/30 rounded-2xl font-bold text-amber-300 text-left transition-colors">
                  Have K as the 3rd letter
                  <p className="text-xs text-amber-500 font-normal mt-1">e.g. Ask, Ink, Make...</p>
                </button>
              </div>
            ) : (
              <div className="p-4 bg-zinc-800/50 rounded-xl text-emerald-400 font-medium text-center">
                ✓ Voted! The answer will shock you.
              </div>
            )}
          </div>
        );

      // FEAR FACTOR
      case 'fear-factor': {
        const round = state.fearFactorRound || 0;
        const pollMap: Record<number, { a: string; b: string; aKey: string; bKey: string; pollKey: string }> = {
          1: { a: '🦈 Shark', b: '🐄 Cow', aKey: 'shark', bKey: 'cow', pollKey: 'round1' },
          2: { a: '✈️ Airplane Crash', b: '🛁 Bathtub', aKey: 'airplane', bKey: 'bathtub', pollKey: 'round2' },
          3: { a: '💣 Terrorism', b: '⚡ Lightning', aKey: 'terrorism', bKey: 'lightning', pollKey: 'round3' },
        };
        const currentRound = pollMap[round];
        const pollId = `fearFactor${round}`;

        if (round === 0 || !currentRound) {
          return (
            <div className="text-center space-y-4">
              <div className="text-5xl">🦈</div>
              <h2 className="text-xl font-bold">Fear Factor</h2>
              <p className="text-zinc-400 text-sm">Get ready to vote! The presenter will start the challenge.</p>
            </div>
          );
        }

        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">Round {round}</h2>
            <p className="text-zinc-300 text-center text-sm">Which kills more humans per year?</p>
            {!voted[pollId] ? (
              <div className="grid grid-cols-1 gap-3">
                <button onClick={() => handleVote(pollId, currentRound.aKey)}
                  className="py-6 bg-red-900/30 hover:bg-red-800/40 border border-red-500/30 rounded-2xl font-bold text-2xl transition-colors">
                  {currentRound.a}
                </button>
                <button onClick={() => handleVote(pollId, currentRound.bKey)}
                  className="py-6 bg-zinc-800/60 hover:bg-zinc-700/60 border border-zinc-600/30 rounded-2xl font-bold text-2xl transition-colors">
                  {currentRound.b}
                </button>
              </div>
            ) : (
              <div className="p-5 bg-zinc-800/50 rounded-2xl text-emerald-400 font-medium text-center">
                <p className="text-2xl mb-1">✓</p>
                <p>Voted! Look at the big screen for the shocking truth.</p>
              </div>
            )}
          </div>
        );
      }

      // CREATIVITY / SLOT MACHINE
      case 'creativity': {
        const items = state.slotItems;
        const pitches = state.inventionPitches || [];
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">🎰 Invention Pitch</h2>

            {items && (
              <div className="bg-purple-900/20 rounded-2xl border border-purple-500/20 p-4 text-center">
                <p className="text-zinc-400 text-xs mb-2">Combine these two objects into one invention:</p>
                <div className="flex justify-center items-center gap-4 text-2xl font-bold text-white">
                  <span>{items.item1}</span>
                  <span className="text-zinc-600">+</span>
                  <span>{items.item2}</span>
                </div>
              </div>
            )}

            {!pitchSubmitted ? (
              <div className="space-y-3">
                <textarea
                  value={inventionPitch}
                  onChange={e => setInventionPitch(e.target.value)}
                  placeholder="Name it + one-sentence pitch..."
                  rows={3}
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-2xl text-white text-sm focus:outline-none focus:border-purple-500 resize-none"
                  disabled={!items}
                />
                <button
                  onClick={() => {
                    if (inventionPitch.trim() && items) {
                      socket.emit('submitInventionPitch', inventionPitch.trim());
                      setPitchSubmitted(true);
                    }
                  }}
                  disabled={!inventionPitch.trim() || !items}
                  className="w-full py-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 rounded-2xl font-bold transition-colors"
                >
                  Submit Pitch
                </button>
                {!items && <p className="text-zinc-600 text-xs text-center">Wait for the presenter to spin the machine...</p>}
              </div>
            ) : (
              <>
                <div className="p-4 bg-purple-900/30 rounded-2xl border border-purple-500/30 text-center">
                  <p className="text-purple-300 font-bold">Pitch submitted! 🚀</p>
                  <p className="text-zinc-500 text-sm mt-1">The presenter will read the best ones.</p>
                </div>
                {pitches.length > 0 && !votedPitch && (
                  <div className="space-y-3">
                    <p className="text-zinc-400 text-sm text-center">Vote for the best invention:</p>
                    <div className="space-y-2 max-h-52 overflow-y-auto">
                      {pitches.map((pitch: string, i: number) => (
                        <button key={i}
                          onClick={() => {
                            socket.emit('voteInvention', i);
                            setVotedPitch(true);
                          }}
                          className="w-full px-4 py-3 bg-zinc-800 hover:bg-purple-900/40 border border-zinc-700 rounded-xl text-sm text-left text-zinc-300 transition-colors">
                          {pitch}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {votedPitch && (
                  <div className="p-3 bg-zinc-800/50 rounded-xl text-emerald-400 text-center text-sm">
                    ✓ Vote cast for best invention!
                  </div>
                )}
              </>
            )}
          </div>
        );
      }

      // DRM
      case 'drm':
        return (
          <div className="w-full max-w-sm space-y-5">
            <h2 className="text-xl font-bold text-center">Memory Test</h2>
            {state.drmState === 'idle' && (
              <div className="text-center space-y-3">
                <div className="text-5xl">👁</div>
                <p className="text-zinc-300">Watch the words flash on the big screen carefully. Remember as many as you can!</p>
              </div>
            )}
            {state.drmState === 'playing' && (
              <div className="text-center space-y-3">
                <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 0.6, repeat: Infinity }}>
                  <div className="text-5xl">👀</div>
                </motion.div>
                <p className="text-emerald-400 font-medium">Words are flashing on screen...</p>
                <p className="text-zinc-500 text-sm">Focus on the big screen. Do not look at your phone!</p>
              </div>
            )}
            {state.drmState === 'voting' && (
              <div className="space-y-5">
                <p className="text-xl font-bold text-center">From the list of words you just saw...</p>
                <p className="text-2xl text-center font-black text-rose-400">Did you see the word</p>
                <div className="text-5xl font-black text-white text-center py-3 bg-rose-900/20 rounded-2xl border border-rose-500/20">
                  SLEEP
                </div>
                {!voted['drm'] ? (
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => handleVote('drm', 'yes')}
                      className="py-6 bg-rose-700/30 hover:bg-rose-600/40 border border-rose-500/30 rounded-2xl font-black text-2xl text-rose-300 transition-colors">
                      YES
                    </button>
                    <button onClick={() => handleVote('drm', 'no')}
                      className="py-6 bg-emerald-700/30 hover:bg-emerald-600/40 border border-emerald-500/30 rounded-2xl font-black text-2xl text-emerald-300 transition-colors">
                      NO
                    </button>
                  </div>
                ) : (
                  <div className="p-4 bg-zinc-800/50 rounded-xl text-emerald-400 font-medium text-center">
                    ✓ Voted! Watch the screen for the surprising result...
                  </div>
                )}
              </div>
            )}
          </div>
        );

      // DEFAULT
      default:
        return (
          <div className="text-center space-y-4">
            <div className="text-5xl">🧠</div>
            <h1 className="text-xl font-bold">Stand by...</h1>
            <p className="text-zinc-400 text-sm">Follow along on the big screen.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-5 font-sans">
      <AnimatePresence mode="wait">
        <motion.div
          key={state.slide}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full flex justify-center"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
