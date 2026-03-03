import { useEffect, useState, useRef } from 'react';
import { socket } from '../lib/socket';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Brain, Lightbulb, Zap, Target, AlertTriangle, Sparkles, Eye, Ear,
  Hand, Scale, AlertCircle, CheckCircle2, XCircle, Timer, Users,
  Shuffle, ChevronRight, HelpCircle, Dna, Lock
} from 'lucide-react';

// ─── Bicycle SVG ────────────────────────────────────────────────────────────
function BicycleSVG({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 310" className={`w-full ${className}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Rear wheel */}
      <circle cx="120" cy="210" r="85" stroke="#6366f1" strokeWidth="7" />
      <circle cx="120" cy="210" r="10" fill="#6366f1" />
      {[0, 30, 60, 90, 120, 150].map(a => (
        <line key={a}
          x1={120 + 10 * Math.cos(a * Math.PI / 180)} y1={210 + 10 * Math.sin(a * Math.PI / 180)}
          x2={120 + 85 * Math.cos(a * Math.PI / 180)} y2={210 + 85 * Math.sin(a * Math.PI / 180)}
          stroke="#6366f1" strokeWidth="2" opacity="0.4" />
      ))}
      {/* Front wheel */}
      <circle cx="390" cy="210" r="85" stroke="#6366f1" strokeWidth="7" />
      <circle cx="390" cy="210" r="10" fill="#6366f1" />
      {[0, 30, 60, 90, 120, 150].map(a => (
        <line key={a}
          x1={390 + 10 * Math.cos(a * Math.PI / 180)} y1={210 + 10 * Math.sin(a * Math.PI / 180)}
          x2={390 + 85 * Math.cos(a * Math.PI / 180)} y2={210 + 85 * Math.sin(a * Math.PI / 180)}
          stroke="#6366f1" strokeWidth="2" opacity="0.4" />
      ))}
      {/* Chain stay */}
      <line x1="255" y1="205" x2="120" y2="210" stroke="white" strokeWidth="6" strokeLinecap="round" />
      {/* Seat tube */}
      <line x1="255" y1="205" x2="237" y2="118" stroke="white" strokeWidth="6" strokeLinecap="round" />
      {/* Down tube */}
      <line x1="255" y1="205" x2="358" y2="135" stroke="white" strokeWidth="6" strokeLinecap="round" />
      {/* Top tube */}
      <line x1="237" y1="118" x2="358" y2="118" stroke="white" strokeWidth="6" strokeLinecap="round" />
      {/* Seat stay */}
      <line x1="237" y1="118" x2="120" y2="210" stroke="white" strokeWidth="4" strokeLinecap="round" />
      {/* Head tube */}
      <line x1="358" y1="108" x2="363" y2="148" stroke="white" strokeWidth="10" strokeLinecap="round" />
      {/* Fork */}
      <line x1="361" y1="148" x2="390" y2="210" stroke="white" strokeWidth="6" strokeLinecap="round" />
      {/* Seat post */}
      <line x1="237" y1="118" x2="242" y2="88" stroke="white" strokeWidth="6" strokeLinecap="round" />
      {/* Saddle */}
      <line x1="218" y1="86" x2="268" y2="86" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
      {/* Handlebar stem */}
      <line x1="359" y1="113" x2="359" y2="85" stroke="white" strokeWidth="6" strokeLinecap="round" />
      {/* Handlebars */}
      <line x1="338" y1="83" x2="380" y2="83" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
      {/* Chainring */}
      <circle cx="255" cy="205" r="22" stroke="#f59e0b" strokeWidth="5" />
      {/* Pedals */}
      <line x1="255" y1="183" x2="255" y2="168" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      <line x1="242" y1="168" x2="268" y2="168" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      <line x1="255" y1="227" x2="255" y2="242" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      <line x1="242" y1="242" x2="268" y2="242" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      {/* Chain */}
      <path d="M 235 205 Q 190 232 120 210" stroke="#f59e0b" strokeWidth="2.5" fill="none" strokeDasharray="5,4" opacity="0.8" />
    </svg>
  );
}

// ─── Duck-Rabbit SVG ─────────────────────────────────────────────────────────
function DuckRabbitSVG() {
  return (
    <svg viewBox="0 0 300 200" className="w-full max-w-xs" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="160" cy="110" rx="90" ry="65" fill="white" opacity="0.95" />
      <ellipse cx="110" cy="80" rx="55" ry="45" fill="white" opacity="0.95" />
      {/* Rabbit ear 1 */}
      <ellipse cx="88" cy="42" rx="14" ry="36" fill="white" opacity="0.95" />
      <ellipse cx="88" cy="42" rx="8" ry="28" fill="#fda4af" opacity="0.6" />
      {/* Rabbit ear 2 */}
      <ellipse cx="118" cy="35" rx="12" ry="34" fill="white" opacity="0.95" />
      <ellipse cx="118" cy="35" rx="7" ry="26" fill="#fda4af" opacity="0.6" />
      {/* Eye */}
      <circle cx="100" cy="78" r="8" fill="#1e1b4b" />
      <circle cx="103" cy="75" r="2.5" fill="white" />
      {/* Duck bill / Rabbit mouth */}
      <path d="M 58 105 Q 42 100 35 108 Q 42 116 58 112" fill="#f59e0b" />
      {/* Duck nostril */}
      <circle cx="38" cy="107" r="2" fill="#92400e" />
    </svg>
  );
}

// ─── Poll Bar ────────────────────────────────────────────────────────────────
function PollBar({ label, count, total, color }: { label: string; count: number; total: number; color: string }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xl font-semibold">
        <span style={{ color }}>{label} ({count})</span>
        <span style={{ color }}>{pct}%</span>
      </div>
      <div className="h-6 bg-black/40 rounded-full overflow-hidden border border-white/5">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

// ─── DRM words (all sleep-related, NOT "sleep") ─────────────────────────────
const DRM_WORDS = ['Bed', 'Rest', 'Awake', 'Tired', 'Dream', 'Wake', 'Snooze', 'Blanket', 'Doze', 'Slumber', 'Nap', 'Peace', 'Yawn', 'Drowsy', 'Night'];

// ─── Slot machine items ──────────────────────────────────────────────────────
const SLOT_ITEMS = ['☂️ Umbrella', '☕ Coffee Maker', '🦆 Rubber Duck', '📁 Filing Cabinet', '🪣 Garden Hose', '📎 Stapler', '⏰ Alarm Clock', '🧀 Cheese Grater', '🎾 Tennis Racket', '🚦 Traffic Cone', '🍞 Bread Loaf', '🪣 Watering Can', '🕯️ Candle', '🩴 Flip Flop', '🪥 Toothbrush', '🅿️ Parking Meter', '📦 Bubble Wrap', '🥔 Potato Masher', '🥽 Swim Goggles', '🔦 Flashlight'];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function SlideView() {
  const [state, setState] = useState<any>({
    slide: 'title',
    riddles: { chess: false, key: false, airliner: false },
    bicycleDrawings: [],
    featuredBicycle: null,
    brainstormPoll: { brainstorm: 0, greenNeedle: 0 },
    brainstormRevealed: false,
    brainstormWord: null,
    cheeseRevealed: false,
    lemonRevealed: false,
    polls: {
      rotation: { same: 0, different: 0 },
      color: { blue: 0, green: 0 },
      availability: { startK: 0, thirdK: 0 },
      drm: { yes: 0, no: 0 },
      duckRabbit: { duck: 0, rabbit: 0 },
      cheese: { 6: 0, 7: 0, 8: 0, other: 0 },
    },
    lilyPadAnswers: {},
    lilyPadTimerEnd: null,
    lilyPadRevealed: false,
    fearFactorRound: 0,
    fearFactorRevealed: false,
    fearFactorPolls: {
      round1: { shark: 0, cow: 0 },
      round2: { airplane: 0, bathtub: 0 },
      round3: { terrorism: 0, lightning: 0 },
    },
    candleSolutions: [],
    candleRevealed: false,
    slotItems: null,
    slotSpinning: false,
    inventionPitches: [],
    inventionVotes: {},
    nineDotSuccesses: 0,
    drmState: 'idle',
    drmWordIndex: -1,
  });

  const [drmDisplayWord, setDrmDisplayWord] = useState('');
  const [drmWordIdx, setDrmWordIdx] = useState(-1);
  const drmIntervalRef = useRef<any>(null);
  const appUrl = import.meta.env.VITE_APP_URL || window.location.origin;

  useEffect(() => {
    socket.on('stateUpdate', (newState: any) => setState(newState));
    return () => { socket.off('stateUpdate'); };
  }, []);

  // DRM word cycling
  useEffect(() => {
    if (state.drmState === 'playing') {
      setDrmWordIdx(0);
      setDrmDisplayWord(DRM_WORDS[0]);
      let idx = 0;
      drmIntervalRef.current = setInterval(() => {
        idx++;
        if (idx >= DRM_WORDS.length) {
          clearInterval(drmIntervalRef.current);
          setDrmDisplayWord('');
          socket.emit('drmComplete');
        } else {
          setDrmWordIdx(idx);
          setDrmDisplayWord(DRM_WORDS[idx]);
        }
      }, 1200);
    } else {
      clearInterval(drmIntervalRef.current);
    }
    return () => clearInterval(drmIntervalRef.current);
  }, [state.drmState]);

  if (!state) return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center text-4xl font-light tracking-widest">
      INITIALIZING...
    </div>
  );

  // ─── RENDER SLIDE ──────────────────────────────────────────────────────────
  const renderSlide = () => {
    switch (state.slide) {

      // ══════════════════════════════════════════════════════════════════════
      // TITLE + RIDDLES
      // ══════════════════════════════════════════════════════════════════════
      case 'title':
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-8">
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 flex flex-col justify-center space-y-8">
                <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}
                  className="flex items-center gap-4 text-indigo-400">
                  <Brain className="w-10 h-10" />
                  <span className="text-2xl font-light tracking-[0.3em] uppercase">Chapter 7 · Module 7.1</span>
                </motion.div>
                <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-7xl xl:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-indigo-200 to-indigo-500 leading-tight">
                  Thinking,<br />Language &<br />Intelligence
                </motion.h1>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <p className="text-zinc-400 text-sm uppercase tracking-widest font-semibold mb-3">Today's Question</p>
                  <p className="text-2xl text-white font-light leading-relaxed">
                    "How much of what you <em className="text-indigo-300">think</em> you know is actually accurate?"
                  </p>
                </motion.div>
              </div>

              <div className="col-span-5 flex flex-col justify-center gap-6">
                {/* QR Code */}
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col items-center gap-4">
                  <div className="bg-white p-4 rounded-2xl">
                    <QRCodeSVG value={appUrl} size={140} />
                  </div>
                  <p className="text-sm text-zinc-400 font-mono tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" /> Scan to join on your phone
                  </p>
                </motion.div>

                {/* Brain Teasers */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
                  className="space-y-3">
                  <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Warm-Up Riddles</p>

                  {/* Riddle 1: Chess */}
                  <div className={`rounded-2xl border p-4 transition-all duration-500 ${state.riddles?.chess ? 'bg-emerald-900/30 border-emerald-500/40' : 'bg-zinc-900/60 border-white/5'}`}>
                    <p className="text-sm text-zinc-300 font-medium mb-1">♟ Emily & Sophia each play 6 games, both win 4 with no ties. How?</p>
                    <AnimatePresence>
                      {state.riddles?.chess && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-emerald-400 text-sm font-bold mt-1">
                          → They weren't playing each other!
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Riddle 2: Key */}
                  <div className={`rounded-2xl border p-4 transition-all duration-500 ${state.riddles?.key ? 'bg-amber-900/30 border-amber-500/40' : 'bg-zinc-900/60 border-white/5'}`}>
                    <p className="text-sm text-zinc-300 font-medium mb-1">🔑 A man uses a key that lets him enter, but can't open any lock. What key?</p>
                    <AnimatePresence>
                      {state.riddles?.key && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-amber-400 text-sm font-bold mt-1">
                          → A piano key (or a map key)!
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Riddle 3: Airliner */}
                  <div className={`rounded-2xl border p-4 transition-all duration-500 ${state.riddles?.airliner ? 'bg-rose-900/30 border-rose-500/40' : 'bg-zinc-900/60 border-white/5'}`}>
                    <p className="text-sm text-zinc-300 font-medium mb-1">✈️ A French airliner crashes in NJ waters. Where do survivors get buried?</p>
                    <AnimatePresence>
                      {state.riddles?.airliner && (
                        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-rose-400 text-sm font-bold mt-1">
                          → You don't bury survivors!
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        );

      // ══════════════════════════════════════════════════════════════════════
      // BICYCLE CHALLENGE
      // ══════════════════════════════════════════════════════════════════════
      case 'bicycle': {
        const drawings = state.bicycleDrawings || [];
        const featured = (state.featuredBicycle !== null && state.featuredBicycle !== undefined)
          ? drawings[state.featuredBicycle] : null;

        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Eye className="w-14 h-14 text-indigo-400" />
                Memory is Reconstruction, Not Photography
              </h2>
            </header>

            {!featured ? (
              <div className="flex-1 flex flex-col gap-8">
                <div className="grid grid-cols-3 gap-6">
                  <div className="col-span-2 bg-zinc-900/60 rounded-3xl border border-white/5 p-8 flex flex-col justify-center">
                    <p className="text-3xl text-white font-light leading-relaxed mb-4">
                      "Close your eyes and picture a <strong className="text-indigo-300">bicycle</strong>. You've seen thousands of them. Now draw one on your phone."
                    </p>
                    <p className="text-zinc-500 text-lg">Draw it as accurately as you possibly can — every part.</p>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="text-6xl font-black text-indigo-400">{drawings.length}</div>
                      <div>
                        <p className="text-xl text-white font-medium">drawings submitted</p>
                        <p className="text-zinc-500">Presenter will reveal one for comparison</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-zinc-900/40 rounded-3xl border border-white/5 p-6 flex flex-col justify-center items-center gap-3">
                    <p className="text-zinc-400 text-sm uppercase tracking-widest font-bold">The Real Thing</p>
                    <BicycleSVG className="max-w-[220px]" />
                    <p className="text-zinc-500 text-xs text-center">Can your brain reconstruct this accurately?</p>
                  </div>
                </div>
                {drawings.length > 0 && (
                  <div className="grid grid-cols-6 gap-3">
                    {drawings.slice(-12).map((d: string, i: number) => (
                      <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                        className="aspect-square bg-white rounded-xl overflow-hidden border border-white/20">
                        <img src={d} className="w-full h-full object-contain" alt={`Drawing ${i}`} />
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-4">
                  <p className="text-center text-zinc-400 text-xl uppercase tracking-wider font-semibold">Student's Reconstruction</p>
                  <div className="flex-1 bg-white rounded-3xl overflow-hidden flex items-center justify-center p-4">
                    <img src={featured} className="max-w-full max-h-full object-contain" alt="Student drawing" />
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <p className="text-center text-zinc-400 text-xl uppercase tracking-wider font-semibold">The Actual Bicycle</p>
                  <div className="flex-1 bg-zinc-900/60 rounded-3xl border border-indigo-500/30 flex items-center justify-center p-8">
                    <BicycleSVG />
                  </div>
                </div>
                <div className="col-span-2 bg-indigo-500/10 rounded-2xl border border-indigo-500/30 p-6 text-center">
                  <p className="text-2xl text-white font-light">
                    Memory is <strong className="text-indigo-300">reconstruction</strong> — not a photograph. Most people draw bicycles that literally <em>cannot function.</em>
                  </p>
                  <p className="text-zinc-400 mt-2">Einstein's insight: mental images are powerful tools, but they are <em>reconstructions from memory.</em></p>
                </div>
              </div>
            )}
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // SENSORY IMAGERY
      // ══════════════════════════════════════════════════════════════════════
      case 'sensory': {
        const brainstormTotal = (state.brainstormPoll?.brainstorm || 0) + (state.brainstormPoll?.greenNeedle || 0);
        const bPct = brainstormTotal > 0 ? Math.round(((state.brainstormPoll?.brainstorm || 0) / brainstormTotal) * 100) : 0;
        const gPct = brainstormTotal > 0 ? Math.round(((state.brainstormPoll?.greenNeedle || 0) / brainstormTotal) * 100) : 0;
        const duckTotal = (state.polls?.duckRabbit?.duck || 0) + (state.polls?.duckRabbit?.rabbit || 0);

        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-6">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Ear className="w-14 h-14 text-emerald-400" />
                Mental Imagery: Beyond the Visual
              </h2>
            </header>

            <div className="grid grid-cols-12 gap-8 flex-1">
              {/* Left: Lemon + Duck-Rabbit */}
              <div className="col-span-5 flex flex-col gap-6">
                {/* Lemon Test */}
                <div className={`bg-zinc-900/60 rounded-3xl border p-7 transition-all duration-700 ${state.lemonRevealed ? 'border-yellow-500/40 bg-yellow-900/10' : 'border-white/5'}`}>
                  <h3 className="text-xl font-bold text-yellow-300 mb-3 flex items-center gap-2">
                    <span className="text-3xl">🍋</span> Gustatory Imagery Test
                  </h3>
                  <AnimatePresence mode="wait">
                    {!state.lemonRevealed ? (
                      <motion.p key="prompt" exit={{ opacity: 0 }} className="text-zinc-300 text-lg font-light leading-relaxed italic">
                        "Close your eyes. Imagine a bright yellow, heavy lemon. You cut it in half. The juice drips. You bring it to your mouth and take a massive, deep bite..."
                      </motion.p>
                    ) : (
                      <motion.div key="reveal" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <p className="text-yellow-200 text-lg font-medium mb-2">Did you salivate? 😮</p>
                        <p className="text-zinc-400 text-sm">Your brain produced a <strong className="text-white">real physical response</strong> to an <em>imagined</em> sensation. Mental imagery spans ALL senses: visual, auditory, gustatory (taste), tactile (touch).</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Duck-Rabbit */}
                <div className="bg-zinc-900/60 rounded-3xl border border-white/5 p-7 flex flex-col items-center gap-4">
                  <h3 className="text-lg font-bold text-white">What do you see first?</h3>
                  <DuckRabbitSVG />
                  <div className="w-full grid grid-cols-2 gap-3 mt-2">
                    <div className="bg-zinc-800/60 rounded-xl p-3 text-center">
                      <p className="text-2xl mb-1">🦆</p>
                      <p className="text-zinc-300 font-medium">Duck</p>
                      <p className="text-indigo-400 font-bold text-xl">{state.polls?.duckRabbit?.duck || 0}</p>
                    </div>
                    <div className="bg-zinc-800/60 rounded-xl p-3 text-center">
                      <p className="text-2xl mb-1">🐰</p>
                      <p className="text-zinc-300 font-medium">Rabbit</p>
                      <p className="text-indigo-400 font-bold text-xl">{state.polls?.duckRabbit?.rabbit || 0}</p>
                    </div>
                  </div>
                  <p className="text-zinc-500 text-xs text-center">Same image — two interpretations. Your mental expectations shape what you perceive.</p>
                </div>
              </div>

              {/* Right: Brainstorm/Green Needle */}
              <div className="col-span-7 flex flex-col gap-6">
                <div className="bg-zinc-900/60 rounded-3xl border border-white/5 p-8 flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">The "Brainstorm / Green Needle" Illusion</h3>
                  <p className="text-zinc-400 mb-6">Play the audio clip. What word do you hear?</p>

                  <div className="flex justify-center gap-8 mb-8">
                    <AnimatePresence>
                      {state.brainstormWord && (
                        <motion.div
                          key={state.brainstormWord}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.5, opacity: 0 }}
                          className="text-6xl font-black text-center"
                          style={{ color: state.brainstormWord === 'Brainstorm' ? '#818cf8' : '#34d399' }}
                        >
                          {state.brainstormWord}
                        </motion.div>
                      )}
                      {!state.brainstormWord && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                          className="text-3xl text-zinc-600 font-light italic text-center">
                          [Audio playing...]
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Poll */}
                  <div className="space-y-4">
                    <PollBar label="🔵 Brainstorm" count={state.brainstormPoll?.brainstorm || 0} total={brainstormTotal} color="#818cf8" />
                    <PollBar label="🟢 Green Needle" count={state.brainstormPoll?.greenNeedle || 0} total={brainstormTotal} color="#34d399" />
                  </div>

                  <AnimatePresence>
                    {state.brainstormRevealed && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="mt-6 bg-gradient-to-r from-indigo-900/40 to-emerald-900/40 rounded-2xl p-5 border border-white/10">
                        <p className="text-xl text-white font-medium mb-2">🤯 The Mind-Bending Truth</p>
                        <p className="text-zinc-300 text-sm leading-relaxed">
                          It's the <strong className="text-white">exact same audio clip</strong> both times. When you read "Brainstorm" on screen, you hear Brainstorm.
                          When you read "Green Needle," you hear Green Needle. Your internal <em>mental expectations</em> override your actual physical senses.
                          This is how powerful mental imagery is!
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Sensory types summary */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-zinc-900/40 rounded-2xl p-4 border border-white/5 text-center">
                    <Eye className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">Visual</p>
                    <p className="text-xs text-zinc-500 mt-1">Easiest & most common</p>
                  </div>
                  <div className="bg-zinc-900/40 rounded-2xl p-4 border border-white/5 text-center">
                    <Ear className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">Auditory</p>
                    <p className="text-xs text-zinc-500 mt-1">Hearing a symphony</p>
                  </div>
                  <div className="bg-zinc-900/40 rounded-2xl p-4 border border-white/5 text-center">
                    <Hand className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-white">Tactile / Taste</p>
                    <p className="text-xs text-zinc-500 mt-1">Feeling cotton, tasting a strawberry</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // MENTAL IMAGES + GENDER + EINSTEIN
      // ══════════════════════════════════════════════════════════════════════
      case 'mental-images': {
        const rotTotal = (state.polls?.rotation?.same || 0) + (state.polls?.rotation?.different || 0);
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Brain className="w-14 h-14 text-indigo-400" />
                Mental Rotation & Gender Differences
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              {/* Left: Rotation Poll */}
              <div className="col-span-5 bg-zinc-900/60 rounded-3xl border border-white/10 p-8 flex flex-col">
                <h3 className="text-2xl font-medium text-white mb-2">Are these the same object?</h3>
                <p className="text-zinc-500 text-sm mb-8">Mentally rotate each one...</p>
                <div className="flex justify-center gap-12 mb-10">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-28 h-28 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-[0_0_30px_rgba(99,102,241,0.4)] flex items-center justify-center text-5xl font-black text-white">
                    L
                  </motion.div>
                  <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-28 h-28 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-[0_0_30px_rgba(99,102,241,0.4)] flex items-center justify-center text-5xl font-black text-white transform -scale-x-100">
                    L
                  </motion.div>
                </div>
                <div className="space-y-4">
                  <PollBar label="✅ Same" count={state.polls?.rotation?.same || 0} total={rotTotal} color="#10b981" />
                  <PollBar label="❌ Different" count={state.polls?.rotation?.different || 0} total={rotTotal} color="#f43f5e" />
                </div>
                <p className="text-zinc-500 text-xs mt-4 text-center">{rotTotal} votes</p>
              </div>

              {/* Right: Einstein + Gender */}
              <div className="col-span-7 flex flex-col gap-6">
                <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/20 rounded-3xl border border-amber-500/20 p-7">
                  <h3 className="text-2xl font-bold text-amber-300 mb-3 flex items-center gap-3">
                    <Lightbulb className="w-7 h-7" /> Einstein's Thought Experiment
                  </h3>
                  <p className="text-zinc-200 text-lg font-light leading-relaxed">
                    At age 16, Einstein pictured himself <strong className="text-white">riding a light beam at the speed of light</strong>. This mental image — a reconstruction, not a real memory — led directly to the Special Theory of Relativity.
                  </p>
                  <p className="text-zinc-400 mt-3 text-sm">Mental images are not "just" imagination. They are a primary tool of human problem-solving and creativity.</p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="bg-pink-900/20 rounded-3xl border border-pink-500/20 p-6">
                    <h4 className="text-pink-400 font-bold text-lg mb-3 flex items-center gap-2">♀ Women (on avg)</h4>
                    <ul className="space-y-2 text-sm text-zinc-300">
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" /> More vivid images of <strong>past experiences</strong></li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" /> Better at visually scanning to <strong>recall object locations</strong></li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-pink-400 mt-0.5 shrink-0" /> Greater imagery use for <strong>remembering</strong></li>
                    </ul>
                  </div>
                  <div className="bg-blue-900/20 rounded-3xl border border-blue-500/20 p-6">
                    <h4 className="text-blue-400 font-bold text-lg mb-3 flex items-center gap-2">♂ Men (on avg)</h4>
                    <ul className="space-y-2 text-sm text-zinc-300">
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" /> More often use imagery to <strong>solve problems</strong></li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" /> Better at <strong>3D mental rotation</strong> (geometry, chess)</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" /> Possibly linked to <strong>fetal testosterone</strong> (neural development)</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-zinc-900/40 rounded-2xl border border-white/5 p-5">
                  <p className="text-zinc-400 text-sm">
                    <strong className="text-amber-400">The Confidence Gap:</strong> In a study of 69 countries, girls reported less confidence in math than boys — even when their actual test scores were <em>identical</em>. This is not a skills gap. It's a perception gap.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // CHEESE PUZZLE (Spatial Reasoning / Insight)
      // ══════════════════════════════════════════════════════════════════════
      case 'cheese': {
        const chTotal = (state.polls?.cheese?.[6] || 0) + (state.polls?.cheese?.[7] || 0) + (state.polls?.cheese?.[8] || 0) + (state.polls?.cheese?.other || 0);
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Lightbulb className="w-14 h-14 text-amber-400" />
                Insight: The Power of the Mind's Eye
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 flex flex-col gap-6">
                <div className="bg-zinc-900/60 rounded-3xl border border-amber-500/20 p-8">
                  <h3 className="text-3xl font-medium text-amber-300 mb-4">🧀 The Cheese Puzzle</h3>
                  <p className="text-2xl text-white font-light leading-relaxed mb-6">
                    You have a solid cube of cheese. You can make exactly <strong className="text-amber-300">3 straight cuts</strong> with a knife.
                    What is the <strong className="text-white">maximum number of pieces</strong> you can get?
                  </p>
                  <p className="text-zinc-400">Use your mental imagery to physically rotate and cut the cheese in your head. Picture it clearly.</p>
                </div>

                <AnimatePresence>
                  {state.cheeseRevealed && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      className="bg-emerald-900/30 rounded-3xl border border-emerald-500/30 p-8">
                      <h3 className="text-3xl font-bold text-emerald-400 mb-4">The Answer: 8 Pieces! 🎉</h3>
                      <div className="grid grid-cols-3 gap-4 text-center mb-6">
                        <div className="bg-black/30 rounded-xl p-4">
                          <p className="text-emerald-300 font-bold text-lg">Cut 1</p>
                          <p className="text-zinc-400 text-sm mt-1">Horizontal slice through the middle</p>
                        </div>
                        <div className="bg-black/30 rounded-xl p-4">
                          <p className="text-emerald-300 font-bold text-lg">Cut 2</p>
                          <p className="text-zinc-400 text-sm mt-1">Vertical slice front to back</p>
                        </div>
                        <div className="bg-black/30 rounded-xl p-4">
                          <p className="text-emerald-300 font-bold text-lg">Cut 3</p>
                          <p className="text-zinc-400 text-sm mt-1">Vertical slice left to right</p>
                        </div>
                      </div>
                      <p className="text-zinc-300 font-light">Most people say 6 (cutting a + shape only 2D). The key insight? Thinking <strong className="text-white">in three dimensions</strong> — like a horizontal cut through the middle — is pure mental spatial reasoning.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="col-span-5 flex flex-col gap-6">
                <div className="bg-zinc-900/60 rounded-3xl border border-white/10 p-8 flex-1">
                  <h3 className="text-xl font-medium text-white mb-6">Your Answers</h3>
                  <div className="space-y-4">
                    <PollBar label="6 pieces" count={state.polls?.cheese?.[6] || 0} total={chTotal} color="#6366f1" />
                    <PollBar label="7 pieces" count={state.polls?.cheese?.[7] || 0} total={chTotal} color="#f59e0b" />
                    <PollBar label="8 pieces ✓" count={state.polls?.cheese?.[8] || 0} total={chTotal} color="#10b981" />
                    <PollBar label="Other" count={state.polls?.cheese?.other || 0} total={chTotal} color="#94a3b8" />
                  </div>
                  <p className="text-zinc-500 text-sm mt-4 text-center">{chTotal} answers</p>
                </div>

                <div className="bg-indigo-900/20 rounded-2xl border border-indigo-500/20 p-6">
                  <h4 className="text-indigo-300 font-bold mb-2">💡 What is Insight?</h4>
                  <p className="text-zinc-300 text-sm font-light leading-relaxed">
                    Insight occurs when a solution suddenly <em>"pops"</em> into the mind. Cognitive psychologists believe it results from <strong className="text-white">restructuring a problem</strong> — seeing it from a fresh perspective and recognizing previously hidden connections.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // CONCEPT FORMATION
      // ══════════════════════════════════════════════════════════════════════
      case 'concepts': {
        const colorTotal = (state.polls?.color?.blue || 0) + (state.polls?.color?.green || 0);
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Target className="w-14 h-14 text-emerald-400" />
                Concept Formation
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 flex flex-col gap-6">
                <div className="bg-zinc-900/40 rounded-3xl p-7 border border-white/5">
                  <p className="text-xl text-zinc-300 font-light leading-relaxed">
                    Concepts are <strong className="text-white">mental categories</strong> we use to group objects, events, and ideas by common features. They evolved for survival.
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-5">
                    <div className="bg-emerald-500/10 rounded-2xl p-5 border border-emerald-500/20">
                      <h4 className="text-emerald-400 font-bold mb-2">🐍 Anticipation</h4>
                      <p className="text-sm text-zinc-400">Classifying a slithering creature as a "snake" prompts us to keep our distance — instantly.</p>
                    </div>
                    <div className="bg-rose-500/10 rounded-2xl p-5 border border-rose-500/20">
                      <h4 className="text-rose-400 font-bold mb-2">☠️ Survival</h4>
                      <p className="text-sm text-zinc-400">Any species that couldn't distinguish poisonous vs. nutritious, or harmless vs. predator, would quickly become <strong className="text-white">extinct</strong>.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="bg-zinc-900/60 rounded-3xl p-7 border border-l-4 border-l-blue-500 border-white/5">
                    <h3 className="text-xl font-bold text-white mb-3">Logical Concepts</h3>
                    <p className="text-zinc-400 text-sm mb-4">Clearly defined rules for membership.</p>
                    <div className="bg-black/40 p-3 rounded-xl text-sm text-zinc-300 font-mono">IF sides === 3 → Triangle</div>
                  </div>
                  <div className="bg-zinc-900/60 rounded-3xl p-7 border border-l-4 border-l-emerald-500 border-white/5">
                    <h3 className="text-xl font-bold text-white mb-3">Natural Concepts</h3>
                    <p className="text-zinc-400 text-sm mb-4">Fuzzy, poorly-defined rules.</p>
                    <div className="bg-black/40 p-3 rounded-xl text-sm text-zinc-300 italic">"Justice", "Freedom"<br />Is a pumpkin a fruit? An olive?</div>
                  </div>
                </div>
              </div>

              <div className="col-span-5 bg-zinc-900/60 rounded-[2.5rem] border border-white/10 p-8 flex flex-col items-center justify-center">
                <h3 className="text-2xl font-medium text-white mb-2 text-center">Fuzzy Boundaries</h3>
                <p className="text-zinc-400 text-center mb-6">Is this color Blue or Green?</p>
                <div className="w-full h-40 rounded-3xl mb-8 shadow-[0_0_50px_rgba(0,128,128,0.3)] border-4 border-white/10" style={{ backgroundColor: '#008080' }} />
                <div className="w-full space-y-5">
                  <PollBar label="🔵 Blue" count={state.polls?.color?.blue || 0} total={colorTotal} color="#3b82f6" />
                  <PollBar label="🟢 Green" count={state.polls?.color?.green || 0} total={colorTotal} color="#10b981" />
                </div>
                <p className="text-zinc-600 font-mono text-xs mt-4 uppercase tracking-widest">{colorTotal} votes</p>
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // PROBLEM SOLVING STRATEGIES
      // ══════════════════════════════════════════════════════════════════════
      case 'problem-solving':
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Lightbulb className="w-14 h-14 text-amber-400" />
                Problem Solving Strategies
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-6 flex-1">
              <div className="col-span-4 space-y-4">
                <div className="bg-zinc-900/40 rounded-2xl p-6 border border-white/5 h-full flex flex-col gap-5">
                  <div className="bg-zinc-800/60 rounded-2xl p-5">
                    <h3 className="text-xl font-bold text-white mb-2">🎲 Trial & Error</h3>
                    <p className="text-zinc-400 text-sm">Hit-or-miss. Try one solution after another until something works. Tedious, but eventually effective.</p>
                  </div>
                  <div className="bg-amber-500/10 rounded-2xl p-5 border border-amber-500/20">
                    <h3 className="text-xl font-bold text-amber-400 mb-2">💡 Insight</h3>
                    <p className="text-amber-200/70 text-sm">Solution suddenly <em>"pops"</em> into the mind. Comes from <strong className="text-white">restructuring the problem</strong> — seeing it from a new angle.</p>
                  </div>
                  <div className="bg-blue-500/10 rounded-2xl p-5 border border-blue-500/20">
                    <h3 className="text-xl font-bold text-blue-300 mb-2">🔢 Algorithms</h3>
                    <p className="text-blue-200/60 text-sm">Step-by-step rules that <em>guarantee</em> a correct answer. Problem: hard to find one that fits complex life problems.</p>
                    <div className="mt-3 bg-black/30 rounded-lg p-2 text-xs font-mono text-zinc-300">Working Algorithm: "Attend every class + study 2hr/hr in class"</div>
                  </div>
                </div>
              </div>

              <div className="col-span-8 flex flex-col gap-5">
                <div className="bg-zinc-900/60 rounded-3xl p-8 border border-white/5">
                  <h3 className="text-2xl font-bold text-emerald-400 mb-6">🧠 Heuristics (Rules of Thumb)</h3>
                  <div className="grid grid-cols-3 gap-5">
                    <div className="bg-emerald-900/20 rounded-2xl p-5 border border-emerald-500/20">
                      <h4 className="text-emerald-300 font-bold mb-2">Means-End</h4>
                      <p className="text-zinc-400 text-sm">Compare your <strong className="text-white">current situation</strong> with the <strong className="text-white">desired end result</strong>. What's the gap? What's the next step to close it?</p>
                    </div>
                    <div className="bg-emerald-900/20 rounded-2xl p-5 border border-emerald-500/20">
                      <h4 className="text-emerald-300 font-bold mb-2">Backward-Working</h4>
                      <p className="text-zinc-400 text-sm">Start with the <strong className="text-white">solution</strong> and work backward. Does the data support reaching it? (<em>→ Lily Pad Challenge next!</em>)</p>
                    </div>
                    <div className="bg-emerald-900/20 rounded-2xl p-5 border border-emerald-500/20">
                      <h4 className="text-emerald-300 font-bold mb-2">Subgoals</h4>
                      <p className="text-zinc-400 text-sm">Break a <strong className="text-white">large, daunting problem</strong> into smaller, more manageable steps. Tackle each one in sequence.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="bg-zinc-900/40 rounded-2xl p-5 border border-white/5">
                    <h4 className="text-white font-bold mb-2">When to use what?</h4>
                    <ul className="text-sm text-zinc-400 space-y-2">
                      <li><span className="text-blue-400 font-medium">Algorithm:</span> Math, programming, clear rule-based problems</li>
                      <li><span className="text-emerald-400 font-medium">Heuristic:</span> Real life, social situations, time pressure</li>
                      <li><span className="text-amber-400 font-medium">Insight:</span> Creative blocks, restructure your framing</li>
                    </ul>
                  </div>
                  <div className="bg-zinc-900/40 rounded-2xl p-5 border border-white/5">
                    <h4 className="text-white font-bold mb-2">The Two-String Problem Preview</h4>
                    <p className="text-sm text-zinc-400">Two strings hang from the ceiling, too far apart to grab both. You have pliers. How do you reach both strings at once? <span className="text-rose-400">(Functional Fixedness!)</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      // ══════════════════════════════════════════════════════════════════════
      // LILY PAD CHALLENGE
      // ══════════════════════════════════════════════════════════════════════
      case 'lily-pad': {
        const answers = state.lilyPadAnswers || {};
        const totalAnswers = Object.values(answers).reduce((sum: number, v: any) => sum + v, 0);
        const sortedAnswers = Object.entries(answers).sort(([, a]: any, [, b]: any) => b - a).slice(0, 8);

        const now = Date.now();
        const timerEnd = state.lilyPadTimerEnd;
        const secondsLeft = timerEnd ? Math.max(0, Math.ceil((timerEnd - now) / 1000)) : null;
        const timerActive = timerEnd && now < timerEnd;

        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Timer className="w-14 h-14 text-emerald-400" />
                The Lily Pad Trap
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 flex flex-col gap-6">
                <div className="bg-emerald-900/20 rounded-3xl border border-emerald-500/20 p-8">
                  <p className="text-3xl text-white font-light leading-relaxed">
                    🌿 A lily pad doubles in size every day. It covers a pond completely in <strong className="text-emerald-300">48 days</strong>.
                  </p>
                  <p className="text-3xl font-bold text-white mt-6">On what day was the pond <strong className="text-emerald-300">half covered?</strong></p>
                  <p className="text-zinc-500 mt-3">Type your answer on your phone. You have 15 seconds!</p>
                </div>

                <AnimatePresence>
                  {state.lilyPadRevealed && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                      className="bg-rose-900/30 rounded-3xl border border-rose-500/30 p-7">
                      <h3 className="text-3xl font-black text-rose-400 mb-3">The Answer: Day 47! 🎯</h3>
                      <p className="text-zinc-200 text-lg font-light leading-relaxed">
                        If the pad <em>doubles every day</em>, then the day before it's fully covered (Day 48), it must be half covered. So the answer is <strong className="text-white">Day 47</strong> — not Day 24!
                      </p>
                      <p className="text-rose-300 mt-3 font-medium">
                        This is the <strong>Backward-Working Heuristic</strong> in action. Start from the solution (Day 48 = full) and work backward (Day 47 = half).
                      </p>
                      <p className="text-zinc-500 mt-2 text-sm">Most people guess Day 24 — dividing 48 by 2. This is convergent, logical... and wrong.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="col-span-5 flex flex-col gap-5">
                {/* Timer */}
                {timerActive && (
                  <motion.div
                    key={secondsLeft}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    className="bg-rose-900/30 border border-rose-500/40 rounded-3xl p-8 text-center">
                    <p className="text-zinc-400 text-sm uppercase tracking-widest mb-2">Time Remaining</p>
                    <div className="text-8xl font-black text-rose-400">{secondsLeft}</div>
                  </motion.div>
                )}

                {/* Answer counter */}
                <div className="bg-zinc-900/60 border border-white/10 rounded-3xl p-6 text-center">
                  <p className="text-zinc-500 text-sm uppercase tracking-widest mb-2">Answers Locked In</p>
                  <div className="text-6xl font-black text-emerald-400">{totalAnswers as number}</div>
                </div>

                {/* Results */}
                {state.lilyPadRevealed && sortedAnswers.length > 0 && (
                  <div className="bg-zinc-900/60 border border-white/10 rounded-3xl p-6 flex-1">
                    <h3 className="text-lg font-bold text-white mb-4">Answer Distribution</h3>
                    <div className="space-y-3">
                      {sortedAnswers.map(([answer, count]: any) => (
                        <div key={answer} className={`space-y-1 ${answer === '47' ? 'opacity-100' : 'opacity-70'}`}>
                          <div className="flex justify-between text-sm font-medium">
                            <span className={answer === '47' ? 'text-emerald-400 font-bold' : 'text-zinc-300'}>
                              Day {answer} {answer === '47' && '✓ CORRECT'}
                            </span>
                            <span className="text-zinc-400">{Math.round((count / (totalAnswers as number)) * 100)}%</span>
                          </div>
                          <div className="h-3 bg-black/40 rounded-full overflow-hidden">
                            <motion.div className="h-full rounded-full"
                              style={{ backgroundColor: answer === '47' ? '#10b981' : '#6366f1' }}
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.round((count / (totalAnswers as number)) * 100)}%` }}
                              transition={{ duration: 0.6 }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // NINE-DOT
      // ══════════════════════════════════════════════════════════════════════
      case 'nine-dot':
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Lightbulb className="w-14 h-14 text-amber-400" />
                Think Outside the Box — Literally
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 space-y-6">
                <div className="bg-zinc-900/60 rounded-3xl p-8 border border-white/5">
                  <h3 className="text-2xl font-medium text-white mb-3">The Nine-Dot Problem</h3>
                  <p className="text-zinc-300 text-lg font-light">Connect all 9 dots using <strong className="text-amber-300">4 straight lines</strong> without lifting your pencil.</p>
                  <p className="text-zinc-500 mt-2">Try it on your phone. Most people fail — because of <strong className="text-rose-400">Mental Set</strong>.</p>
                </div>
                <div className="bg-rose-900/20 rounded-3xl p-7 border border-rose-500/20">
                  <h3 className="text-2xl font-bold text-rose-400 mb-3 flex items-center gap-3"><AlertCircle className="w-7 h-7" /> Mental Set</h3>
                  <p className="text-zinc-200 text-lg font-light leading-relaxed">The tendency to rely on strategies that worked in the past. Most people <em>assume</em> they must stay within the imaginary square formed by the dots — but the solution requires drawing <strong className="text-white">outside the box!</strong></p>
                  <p className="text-zinc-400 mt-3 text-sm">Example: If a car rolls backward, a passenger (mental set from driving) might search for a brake pedal on the floor — instead of looking for the hand brake.</p>
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-6 items-center justify-center">
                <div className="grid grid-cols-3 gap-10 p-12 bg-zinc-900/60 rounded-3xl border border-white/5">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.5)]" />
                  ))}
                </div>
                <div className="bg-zinc-900/60 rounded-2xl p-5 border border-white/10 text-center w-full">
                  <p className="text-zinc-400 text-sm mb-2 uppercase tracking-wider">Solved on their phones</p>
                  <p className="text-6xl font-black text-amber-400">{state.nineDotSuccesses || 0}</p>
                </div>
              </div>
            </div>
          </div>
        );

      // ══════════════════════════════════════════════════════════════════════
      // BOX-CANDLE (MACGYVER)
      // ══════════════════════════════════════════════════════════════════════
      case 'box-candle': {
        const solutions = state.candleSolutions || [];
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <AlertTriangle className="w-14 h-14 text-rose-500" />
                The MacGyver Survival Test
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-6 flex flex-col gap-6">
                <div className="bg-zinc-900/60 rounded-3xl p-8 border border-white/5 flex-1">
                  <h3 className="text-2xl font-light text-white mb-6">You're given these three items:</h3>
                  <div className="flex justify-around mb-8">
                    {['🕯️', '📌', '📦'].map((e, i) => (
                      <motion.div key={i} whileHover={{ scale: 1.15, rotate: 5 }}
                        className="text-8xl drop-shadow-2xl cursor-pointer">
                        {e}
                      </motion.div>
                    ))}
                  </div>
                  <p className="text-lg text-zinc-300 font-light leading-relaxed">
                    "Attach the candle to the <strong className="text-white">wall</strong> so that wax will NOT drip on the table below. You can only use what's on the table."
                  </p>
                  <p className="text-zinc-500 mt-3 text-sm">Submit your solution on your phone →</p>
                </div>

                <AnimatePresence>
                  {state.candleRevealed && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                      className="bg-rose-900/20 rounded-3xl border border-rose-500/30 p-7">
                      <h3 className="text-2xl font-bold text-rose-400 mb-3">🎯 The Solution</h3>
                      <ol className="list-decimal list-inside space-y-2 text-zinc-300">
                        <li>Empty the <strong className="text-white">tack box</strong></li>
                        <li>Tack the <strong className="text-white">empty box to the wall</strong> (using the tacks)</li>
                        <li>Place the candle <strong className="text-white">inside the box</strong> — it becomes a shelf</li>
                        <li>Light the candle with the matches</li>
                      </ol>
                      <p className="text-rose-300 font-medium mt-4">This is <strong className="text-white">Functional Fixedness</strong> — you couldn't see the tack box as anything other than a container. You had to see it as a <em>shelf</em>.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="col-span-6 flex flex-col gap-4">
                <div className="bg-zinc-900/40 rounded-2xl border border-white/5 p-5">
                  <p className="text-zinc-400 text-sm uppercase tracking-wider font-bold mb-3">Live Student Solutions</p>
                  <div className="space-y-3 max-h-[55vh] overflow-y-auto">
                    <AnimatePresence>
                      {solutions.length === 0 && (
                        <p className="text-zinc-600 italic text-sm">Waiting for solutions to come in...</p>
                      )}
                      {solutions.map((sol: string, i: number) => (
                        <motion.div key={i}
                          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                          className="bg-zinc-800/60 rounded-xl p-4 border border-white/5 text-sm text-zinc-300">
                          <span className="text-zinc-600 text-xs mr-2">#{i + 1}</span>
                          {sol}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="bg-rose-900/20 rounded-2xl border border-rose-500/20 p-5">
                  <h4 className="text-rose-400 font-bold mb-2 flex items-center gap-2"><AlertCircle className="w-5 h-5" /> Functional Fixedness</h4>
                  <p className="text-zinc-300 text-sm font-light">The inability to see how familiar objects can be used in <strong className="text-white">new or unconventional ways</strong>. The Two-String Problem (using pliers as a pendulum weight) is another classic example.</p>
                </div>
                <div className="bg-zinc-900/40 rounded-2xl border border-white/5 p-5">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2"><Eye className="w-5 h-5 text-blue-400" /> Irrelevant Information</h4>
                  <p className="text-zinc-400 text-sm font-light">The tendency to let irrelevant details distract you from what actually matters. <em className="text-indigo-300">"Where do you bury the survivors?"</em> — your brain got distracted by location, when the word "survivors" contained everything you needed.</p>
                </div>
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // TWO-STRING PROBLEM
      // ══════════════════════════════════════════════════════════════════════
      case 'two-string':
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <AlertTriangle className="w-14 h-14 text-orange-500" />
                The Two-String Problem
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 flex flex-col gap-6">
                <div className="bg-zinc-900/60 rounded-3xl p-8 border border-white/5">
                  <h3 className="text-2xl font-light text-white mb-4">The Setup</h3>
                  <p className="text-xl text-zinc-300 font-light leading-relaxed mb-6">
                    Two strings hang from a ceiling. They are too far apart to grab both at the same time. In the room, you have a pair of <strong className="text-orange-300">pliers</strong>. How do you tie the two strings together?
                  </p>
                  <div className="flex justify-center gap-16 py-4">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-2 h-32 bg-zinc-400 rounded-full" />
                      <div className="text-2xl">🪢</div>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-2 h-32 bg-zinc-400 rounded-full" />
                      <div className="text-2xl">🪢</div>
                    </div>
                  </div>
                  <p className="text-zinc-500 text-sm text-center">The strings are too far apart. You cannot stretch to reach both.</p>
                </div>

                <div className="bg-orange-900/20 rounded-3xl border border-orange-500/20 p-7">
                  <h3 className="text-2xl font-bold text-orange-400 mb-3">💡 The Solution</h3>
                  <p className="text-zinc-200 text-lg leading-relaxed">Tie the <strong className="text-white">pliers</strong> to one string and set it swinging like a <strong className="text-orange-300">pendulum</strong>. Then walk to the other string, grab it, and catch the swinging pliers-string as it comes toward you.</p>
                  <p className="text-zinc-400 mt-3 text-sm">Most people see pliers as a <em>gripping tool only</em>. <strong className="text-white">Functional Fixedness</strong> blocks the insight that the pliers could be used as a <em>weight</em>.</p>
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-5">
                <div className="bg-zinc-900/60 rounded-3xl p-7 border border-white/10 flex-1">
                  <h3 className="text-xl font-bold text-white mb-5">Mental Roadblocks Summary</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Mental Set', color: 'rose', desc: 'Using old strategies when a new approach is needed. (Searching for the brake pedal.)' },
                      { name: 'Functional Fixedness', color: 'orange', desc: 'Unable to see new uses for familiar objects. (Tack box = shelf. Pliers = pendulum.)' },
                      { name: 'Irrelevant Information', color: 'blue', desc: 'Letting distracting details cloud the key facts. (Burying survivors.)' },
                    ].map(b => (
                      <div key={b.name} className={`bg-${b.color}-900/20 rounded-2xl p-4 border border-${b.color}-500/20`}>
                        <p className={`text-${b.color}-400 font-bold text-sm mb-1`}>{b.name}</p>
                        <p className="text-zinc-400 text-xs">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-zinc-900/40 rounded-2xl border border-white/5 p-5">
                  <p className="text-zinc-400 text-sm italic">
                    "The measure of intelligence is the ability to change." — Albert Einstein
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      // ══════════════════════════════════════════════════════════════════════
      // DECISION MAKING
      // ══════════════════════════════════════════════════════════════════════
      case 'decision-making': {
        const availTotal = (state.polls?.availability?.startK || 0) + (state.polls?.availability?.thirdK || 0);
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Scale className="w-14 h-14 text-blue-400" />
                Decision Making & Cognitive Biases
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 space-y-5">
                <div className="bg-zinc-900/40 rounded-2xl p-5 border border-white/5">
                  <p className="text-xl text-zinc-300 font-light">We <em>think</em> we're logical. We're not. <strong className="text-white">Cognitive biases</strong> systematically distort our decisions.</p>
                </div>
                {[
                  {
                    name: 'Confirmation Bias',
                    color: 'rose',
                    icon: '🔒',
                    desc: 'Tendency to stick to an initial hypothesis even when faced with strong contrary evidence. We place more weight on info that confirms our beliefs.',
                    example: 'A biased juror ignores evidence that contradicts their initial gut feeling about the defendant.'
                  },
                  {
                    name: 'Representativeness Heuristic',
                    color: 'amber',
                    icon: '👤',
                    desc: 'Assuming a small sample of behavior represents a larger population. The basis of first impressions and stereotyping.',
                    example: '"He looks like a criminal" — based on one brief encounter.'
                  },
                  {
                    name: 'Availability Heuristic',
                    color: 'blue',
                    icon: '📺',
                    desc: 'Basing decisions on examples most easily recalled. Vivid TV images of plane crashes make us overestimate the risk of flying.',
                    example: 'Fear Factor Challenge coming up → proves this live!'
                  },
                ].map(b => (
                  <div key={b.name} className={`bg-zinc-900/60 rounded-2xl p-6 border border-l-4 border-l-${b.color}-500 border-white/5`}>
                    <h3 className="text-xl font-bold text-white mb-1">{b.icon} {b.name}</h3>
                    <p className="text-zinc-400 text-sm mb-2">{b.desc}</p>
                    <p className="text-zinc-600 text-xs italic">{b.example}</p>
                  </div>
                ))}
              </div>

              <div className="col-span-5 bg-zinc-900/60 rounded-[2.5rem] border border-white/10 p-8 flex flex-col items-center justify-center">
                <h3 className="text-2xl font-medium text-white mb-3 text-center">Availability Test</h3>
                <p className="text-zinc-400 text-center mb-8">Are there more English words that <em>start with K</em>, or have <em>K as the 3rd letter?</em></p>
                <div className="w-full space-y-5">
                  <PollBar label="Starts with K" count={state.polls?.availability?.startK || 0} total={availTotal} color="#818cf8" />
                  <PollBar label="K as 3rd letter" count={state.polls?.availability?.thirdK || 0} total={availTotal} color="#f59e0b" />
                </div>
                <div className="mt-8 p-5 bg-blue-500/10 rounded-2xl border border-blue-500/20 w-full">
                  <p className="text-blue-300 text-sm text-center">
                    <strong>Fact:</strong> There are ~3x more words with K as the 3rd letter. But words starting with K are easier to recall — so our brains overestimate them!
                  </p>
                </div>
                <p className="text-zinc-600 text-xs mt-3 font-mono">{availTotal} votes</p>
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // FEAR FACTOR (AVAILABILITY HEURISTIC GAME)
      // ══════════════════════════════════════════════════════════════════════
      case 'fear-factor': {
        const round = state.fearFactorRound || 0;
        const revealed = state.fearFactorRevealed;
        const fp = state.fearFactorPolls || {};

        const rounds = [
          {
            q: 'Which kills more humans per year?',
            a: { label: '🦈 Shark', key: 'shark', color: '#3b82f6' },
            b: { label: '🐄 Cow', key: 'cow', color: '#10b981' },
            poll: fp.round1 || { shark: 0, cow: 0 },
            winner: 'cow',
            stats: '🦈 ~10 humans/year globally · 🐄 ~22 humans/year (US alone)',
          },
          {
            q: 'Which kills more humans per year?',
            a: { label: '✈️ Airplane Crash', key: 'airplane', color: '#f59e0b' },
            b: { label: '🛁 Bathtub Drowning', key: 'bathtub', color: '#8b5cf6' },
            poll: fp.round2 || { airplane: 0, bathtub: 0 },
            winner: 'bathtub',
            stats: '✈️ ~500 deaths/year · 🛁 ~335 drownings/year in the US alone',
          },
          {
            q: 'Which kills more Americans per year?',
            a: { label: '💣 Terrorism', key: 'terrorism', color: '#ef4444' },
            b: { label: '⚡ Lightning Strike', key: 'lightning', color: '#eab308' },
            poll: fp.round3 || { terrorism: 0, lightning: 0 },
            winner: 'lightning',
            stats: '💣 ~20 deaths/year avg · ⚡ ~49 deaths/year',
          },
        ];

        const currentRound = rounds[round > 0 ? round - 1 : 0];
        if (!currentRound) return <div className="text-white">Loading...</div>;
        const pollTotal = (currentRound.poll as any)[currentRound.a.key] + (currentRound.poll as any)[currentRound.b.key];

        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8 flex items-center justify-between">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Zap className="w-14 h-14 text-rose-400" />
                Fear Factor: Availability Heuristic
              </h2>
              <div className="flex gap-3">
                {[1, 2, 3].map(r => (
                  <div key={r} className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 ${round >= r ? 'bg-rose-500 border-rose-400 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-600'}`}>
                    {r}
                  </div>
                ))}
              </div>
            </header>

            <div className="flex-1 flex flex-col gap-6">
              <p className="text-3xl text-zinc-300 font-light text-center">{currentRound.q}</p>

              <div className="grid grid-cols-2 gap-8 flex-1">
                {[currentRound.a, currentRound.b].map((opt: any) => {
                  const count = (currentRound.poll as any)[opt.key] || 0;
                  const pct = pollTotal > 0 ? Math.round((count / pollTotal) * 100) : 0;
                  const isWinner = opt.key === currentRound.winner;
                  return (
                    <motion.div key={opt.key}
                      className={`rounded-3xl border-2 p-10 flex flex-col items-center justify-center gap-4 transition-all duration-700 ${revealed && isWinner ? 'border-emerald-500/60 bg-emerald-900/20' : revealed && !isWinner ? 'border-rose-500/30 bg-rose-900/10 opacity-60' : 'border-white/10 bg-zinc-900/60'}`}>
                      <div className="text-9xl">{opt.label.split(' ')[0]}</div>
                      <p className="text-3xl font-bold text-white text-center">{opt.label.split(' ').slice(1).join(' ')}</p>
                      {pollTotal > 0 && (
                        <div className="w-full mt-4 space-y-2">
                          <div className="flex justify-between font-bold text-2xl" style={{ color: opt.color }}>
                            <span>{count} votes</span><span>{pct}%</span>
                          </div>
                          <div className="h-5 bg-black/40 rounded-full overflow-hidden">
                            <motion.div className="h-full rounded-full" style={{ backgroundColor: opt.color }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8 }} />
                          </div>
                        </div>
                      )}
                      {revealed && isWinner && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-emerald-400 font-black text-2xl mt-2">
                          ✓ ACTUALLY MORE DEADLY
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <AnimatePresence>
                {revealed && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-blue-900/20 rounded-2xl border border-blue-500/20 p-5 text-center">
                    <p className="text-blue-300 text-lg">{currentRound.stats}</p>
                    <p className="text-zinc-400 text-sm mt-2">The news doesn't run dramatic stories about bathtubs and cows. But it <em>does</em> run stories about sharks and planes — so those feel more dangerous. That's the <strong className="text-white">Availability Heuristic</strong>.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // CREATIVITY + SLOT MACHINE
      // ══════════════════════════════════════════════════════════════════════
      case 'creativity': {
        const pitches = state.inventionPitches || [];
        const votes = state.inventionVotes || {};
        const items = state.slotItems;

        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-6">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Zap className="w-14 h-14 text-purple-400" />
                Creativity & Divergent Thinking
              </h2>
            </header>

            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-5 flex flex-col gap-5">
                <div className="bg-purple-900/20 rounded-3xl border border-purple-500/20 p-7">
                  <h3 className="text-xl font-bold text-purple-400 mb-3">Divergent vs Convergent</h3>
                  <div className="space-y-3">
                    <div className="bg-purple-900/30 rounded-xl p-4">
                      <p className="text-purple-300 font-bold text-sm">Divergent Thinking</p>
                      <p className="text-zinc-400 text-sm mt-1">Conceiving new uses for familiar objects. Multiple "right" answers. The wellspring of invention.</p>
                    </div>
                    <div className="bg-zinc-800/60 rounded-xl p-4">
                      <p className="text-zinc-300 font-bold text-sm">Convergent Thinking</p>
                      <p className="text-zinc-500 text-sm mt-1">Finding the one correct answer. Typical of exams and algorithms.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-900/40 rounded-2xl border border-white/5 p-6">
                  <h4 className="text-white font-bold mb-4">Cognitive Processes</h4>
                  <div className="space-y-3 text-sm">
                    <div><strong className="text-indigo-400">Analogy:</strong> <span className="text-zinc-400">A.G. Bell likened the eardrum to the mechanism of the telephone — invented it by analogy.</span></div>
                    <div><strong className="text-emerald-400">Conceptual Combination:</strong> <span className="text-zinc-400">"Veggie burger", "home page" — merge two concepts into something new.</span></div>
                    <div><strong className="text-amber-400">Conceptual Expansion:</strong> <span className="text-zinc-400">A chef creates a new dish from a traditional recipe. An architect repurposes an old building.</span></div>
                  </div>
                </div>
              </div>

              <div className="col-span-7 flex flex-col gap-5">
                {/* Slot Machine */}
                <div className="bg-zinc-900/60 rounded-3xl border border-white/10 p-7 flex flex-col items-center">
                  <h3 className="text-2xl font-medium text-white mb-4">🎰 Invention Slot Machine</h3>
                  {!items ? (
                    <div className="text-center py-4">
                      <div className="text-5xl font-black text-zinc-700 tracking-widest mb-3">? + ?</div>
                      <p className="text-zinc-500">Presenter spins the machine to reveal two random objects...</p>
                    </div>
                  ) : state.slotSpinning ? (
                    <motion.div animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.3, repeat: Infinity }}
                      className="text-4xl font-black text-indigo-400 py-4">
                      🎰 SPINNING...
                    </motion.div>
                  ) : (
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="w-full">
                      <div className="flex items-center justify-center gap-8 mb-6">
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5 text-center min-w-[160px] shadow-[0_0_30px_rgba(99,102,241,0.4)]">
                          <p className="text-4xl mb-2">{items.item1?.split(' ')[0]}</p>
                          <p className="text-white font-bold">{items.item1?.split(' ').slice(1).join(' ')}</p>
                        </div>
                        <div className="text-4xl font-black text-zinc-500">+</div>
                        <div className="bg-gradient-to-br from-purple-600 to-pink-700 rounded-2xl p-5 text-center min-w-[160px] shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                          <p className="text-4xl mb-2">{items.item2?.split(' ')[0]}</p>
                          <p className="text-white font-bold">{items.item2?.split(' ').slice(1).join(' ')}</p>
                        </div>
                      </div>
                      <p className="text-zinc-400 text-center text-sm">Invent a product that combines both. Give it a name + one-sentence pitch!</p>
                    </motion.div>
                  )}
                </div>

                {/* Pitches */}
                {pitches.length > 0 && (
                  <div className="bg-zinc-900/40 rounded-2xl border border-white/5 p-5 flex-1">
                    <p className="text-zinc-400 text-sm uppercase tracking-wider font-bold mb-3">Invention Pitches ({pitches.length})</p>
                    <div className="flex flex-wrap gap-3 max-h-[200px] overflow-y-auto">
                      <AnimatePresence>
                        {pitches.map((pitch: string, i: number) => (
                          <motion.div key={i}
                            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                            className="px-4 py-2 bg-gradient-to-r from-purple-700/70 to-indigo-700/70 rounded-full text-sm text-white border border-white/10 shadow-md">
                            {pitch}
                            {(votes[i] || 0) > 0 && (
                              <span className="ml-2 text-yellow-300 font-bold">👍 {votes[i]}</span>
                            )}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }

      // ══════════════════════════════════════════════════════════════════════
      // DRM MEMORY TASK
      // ══════════════════════════════════════════════════════════════════════
      case 'drm': {
        const drmTotal = (state.polls?.drm?.yes || 0) + (state.polls?.drm?.no || 0);
        return (
          <div className="flex flex-col h-full w-full max-w-7xl mx-auto relative z-10 pt-10">
            <header className="mb-8">
              <h2 className="text-5xl font-black tracking-tight text-white flex items-center gap-5">
                <Brain className="w-14 h-14 text-rose-400" />
                The DRM Paradigm: Creating False Memories
              </h2>
            </header>
            <div className="grid grid-cols-12 gap-8 flex-1">
              <div className="col-span-7 flex flex-col gap-6 items-center justify-center">
                {state.drmState === 'idle' && (
                  <div className="text-center space-y-4">
                    <p className="text-3xl text-zinc-300 font-light">Pay close attention to the words that appear on screen.</p>
                    <p className="text-zinc-500 text-xl">The presenter will start the task shortly...</p>
                    <div className="text-8xl mt-6">🧠</div>
                  </div>
                )}
                {state.drmState === 'playing' && (
                  <AnimatePresence mode="wait">
                    <motion.div key={drmDisplayWord}
                      initial={{ opacity: 0, scale: 0.5, y: 30 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 1.5, y: -30 }}
                      transition={{ duration: 0.4 }}
                      className="text-center">
                      <div className="text-[12rem] font-black text-white leading-none tracking-tight"
                        style={{ textShadow: '0 0 80px rgba(239,68,68,0.4)' }}>
                        {drmDisplayWord}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
                {state.drmState === 'voting' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="text-center space-y-6 w-full max-w-lg">
                    <h3 className="text-4xl font-bold text-white">Did you see the word...</h3>
                    <div className="text-9xl font-black text-rose-400" style={{ textShadow: '0 0 60px rgba(248,113,113,0.6)' }}>
                      SLEEP
                    </div>
                    <p className="text-2xl text-zinc-300">...on the list?</p>
                    <p className="text-zinc-500">Vote on your phone →</p>
                  </motion.div>
                )}
              </div>

              <div className="col-span-5 flex flex-col gap-5">
                {state.drmState !== 'idle' && (
                  <>
                    <div className="bg-zinc-900/60 rounded-3xl border border-white/10 p-7">
                      <h3 className="text-xl font-medium text-white mb-4">Results</h3>
                      <div className="space-y-4">
                        <PollBar label="✓ Yes, I saw SLEEP" count={state.polls?.drm?.yes || 0} total={drmTotal} color="#f43f5e" />
                        <PollBar label="✗ No, I didn't" count={state.polls?.drm?.no || 0} total={drmTotal} color="#10b981" />
                      </div>
                      <p className="text-zinc-600 text-xs mt-3 font-mono">{drmTotal} votes</p>
                    </div>

                    {state.drmState === 'voting' && drmTotal > 0 && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="bg-rose-900/20 rounded-2xl border border-rose-500/20 p-6">
                        <h4 className="text-rose-400 font-bold text-lg mb-2">🚨 SLEEP was NEVER on the list!</h4>
                        <p className="text-zinc-300 text-sm font-light leading-relaxed">
                          All the words were <em>related</em> to sleep (bed, rest, dream, tired...). Your brain encoded the <strong className="text-white">gist</strong> of the list and <em>created</em> a memory of seeing "SLEEP." This is a <strong className="text-white">false memory</strong> — generated by your own cognitive system.
                        </p>
                        <p className="text-zinc-500 text-xs mt-3">This is confirmation bias in action: your brain "confirmed" sleep because everything pointed to it.</p>
                      </motion.div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        );
      }

      default:
        return <div className="text-white text-3xl flex items-center justify-center h-full">Slide not found</div>;
    }
  };

  return (
    <div className="h-screen w-screen bg-zinc-950 overflow-hidden font-sans relative selection:bg-indigo-500/30">
      {/* Subtle grid background */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-indigo-600/5 rounded-full blur-[150px] pointer-events-none" />

      <AnimatePresence mode="wait">
        <motion.div
          key={state.slide}
          initial={{ opacity: 0, filter: 'blur(12px)', scale: 0.97 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)', scale: 1.03 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full px-10 py-6 relative z-10"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
