import { useEffect, useState } from 'react';
import { socket } from '../lib/socket';
import { QRCodeSVG } from 'qrcode.react';

const SLIDES = [
  {
    id: 'title',
    label: '🧠 Title & Brain Teasers',
    script: 'Welcome to Chapter 7.1: Thinking. Start with the riddles. Reveal them one at a time — let the class struggle first. Riddle 1: Emily & Sophia each win 4 of 6 chess games. Answer: They weren\'t playing each other. Riddle 2: A key that lets you enter but can\'t open locks. Answer: A piano key. Riddle 3: Where do you bury the survivors? Answer: You don\'t bury survivors! These illustrate irrelevant information and mental set — core topics today.'
  },
  {
    id: 'bicycle',
    label: '🚲 Bicycle Challenge',
    script: 'Tell the class: "Close your eyes and picture a bicycle. You\'ve seen thousands. Now draw one on your phone, as accurately as possible." Wait 60-90 seconds. Once drawings come in, select one to feature — ideally one that shows a common error (chain connects both wheels, frame blocks pedals, etc). Hit "Feature Drawing" on a submitted drawing. The side-by-side comparison will reveal that memory is reconstruction, not photography — just like Einstein\'s thought experiments.'
  },
  {
    id: 'sensory',
    label: '🍋 Sensory Imagery',
    script: 'Read the lemon script slowly: "Imagine a bright yellow, heavy lemon. You cut it in half. The juice drips onto your fingers. You bring half of the lemon to your mouth and take a massive bite into the sour flesh." Then ask: "Did you salivate?" Click Reveal Lemon. Next: the Duck-Rabbit — show it and see who says duck vs rabbit. Finally, for the Brainstorm/Green Needle: play the audio clip from YouTube (search "brainstorm green needle") on your speaker, while the poll runs on student phones. First show them the word "Brainstorm" — click Show Word. Let them vote. Then click "Green Needle" — SAME audio. Watch their answers change! This is the power of mental expectation overriding physical sensation.'
  },
  {
    id: 'mental-images',
    label: '🔄 Mental Rotation + Gender',
    script: 'The L shapes on screen are spinning. Ask students to vote on their phones: same or different? Answer: they are mirror images (different). Transition to gender differences: women tend to have more vivid autobiographical imagery and are better at visual scanning/location recall. Men tend to use imagery more for problem-solving and outperform on 3D rotation (potentially linked to fetal testosterone exposure). Key caveat: the confidence gap — in 69 countries, girls reported less math confidence than boys even with equal scores. Perception ≠ ability.'
  },
  {
    id: 'cheese',
    label: '🧀 Cheese Puzzle (Insight)',
    script: 'Ask students to close their eyes and picture a solid cube of cheese. They can make exactly 3 straight cuts. What\'s the maximum number of pieces? Most will say 6 (cutting a + shape like a pizza). Some might say 7. The answer is 8 — you need a horizontal cut through the middle, which requires true 3D spatial reasoning. This is pure mental imagery: rotating and cutting the cheese in your mind\'s eye. Wait for answers to come in, then click Reveal Answer and walk through the three cuts.'
  },
  {
    id: 'concepts',
    label: '🎯 Concept Formation',
    script: 'Concepts are mental categories grouping things by common features. They evolved for survival — a species that can\'t distinguish snake from stick, or poisonous from nutritious, goes extinct. Logical concepts: clearly defined rules (a triangle must have 3 sides). Natural concepts: fuzzy rules (what makes a fruit a fruit? Is an olive a fruit? A pumpkin?). Launch the fuzzy concept poll: show the teal (#008080) color and ask — Blue or Green? Results will be split. This demonstrates that natural concepts have no hard boundary. Neither answer is wrong!'
  },
  {
    id: 'problem-solving',
    label: '💡 Problem Solving Strategies',
    script: 'Walk through the four main approaches: Trial & Error (tedious but works), Insight (sudden "pop" — from restructuring), Algorithms (guaranteed if you can find the right one — working algorithm example: "attend every class"), and Heuristics (rules of thumb). Three key heuristics: Means-End (compare current to goal, reduce the gap), Backward-Working (start from the solution, work back), and Subgoals (break the big problem into smaller steps). The Lily Pad Challenge next will test backward-working live.'
  },
  {
    id: 'lily-pad',
    label: '🌿 Lily Pad Challenge',
    script: 'This tests the backward-working heuristic. Tell students: "A lily pad doubles in size every day. It covers a pond in 48 days. What day is it half covered? You have 15 seconds — type your answer on your phone." Click Start Timer. Most will say 24 (dividing 48 by 2). The correct answer is Day 47 — because if it doubles every day, the day BEFORE it\'s fully covered (Day 48) it must be half covered. Backward-working reveals the answer instantly. Click Reveal Answer and show the distribution chart.'
  },
  {
    id: 'nine-dot',
    label: '⬛ Nine-Dot Problem',
    script: 'Students try to connect all 9 dots with 4 straight lines without lifting their pencil on their phones. Most fail because of mental set — they assume they must stay within the imaginary square formed by the dots. The solution requires drawing OUTSIDE the box. This is why we say "think outside the box" — the phrase literally comes from this puzzle. The solution: start top-right corner, draw diagonally down-left past the dots, then two more diagonal lines going back and forth outside the grid.'
  },
  {
    id: 'box-candle',
    label: '🕯️ MacGyver Challenge',
    script: 'Show the candle, tacks, matches. Challenge: "Attach the candle to the wall so wax won\'t drip on the table. Use only what\'s on the table." Students type their solutions on their phones. Watch the feed — most will fail due to functional fixedness: they\'ll try to melt wax to stick it to the wall, or pin the candle directly. The solution: empty the tack box, tack the box to the wall as a shelf, place candle inside. When ready, click Reveal Solution. You can also feature the most creative (wrong) answer.'
  },
  {
    id: 'two-string',
    label: '🪢 Two-String Problem',
    script: 'Two strings hang from ceiling — too far to grab both. You have pliers. How do you connect them? The solution: tie pliers to one string and set it swinging like a pendulum. Walk to the other string. Catch the swinging pliers-string. Functional fixedness makes people see pliers only as a gripping tool — not as a weight. This slide also summarizes all three mental roadblocks: Mental Set, Functional Fixedness, and Irrelevant Information.'
  },
  {
    id: 'decision-making',
    label: '⚖️ Decision Making Biases',
    script: 'Cover the three big biases. Confirmation Bias: we stick to initial hypotheses and weight confirming evidence more heavily (biased juror example). Representativeness Heuristic: judging a whole group by one sample — the basis of first impressions and stereotyping. Availability Heuristic: basing decisions on what\'s most easily recalled. The K-words poll: are there more words starting with K, or with K as the 3rd letter? Answer: 3rd letter (3x more) — but starting-K words are easier to recall, so we overestimate them. Fear Factor slide coming up will prove this dramatically.'
  },
  {
    id: 'fear-factor',
    label: '🦈 Fear Factor Challenge',
    script: 'Three rounds. Each time, click "Next Round" then "Show Vote" to reveal after students vote on their phones. Round 1: Shark vs Cow — Cows win (~22 US deaths/year vs ~10). Round 2: Airplane vs Bathtub — Bathtubs are nearly as deadly in the US. Round 3: Terrorism vs Lightning — Lightning kills more Americans annually. The dramatic images of sharks/planes/terrorism are VIVID and AVAILABLE in our memory — so we overestimate their risk. Boring bathtub drownings don\'t make the news, so our brains don\'t have a vivid mental image to recall.'
  },
  {
    id: 'creativity',
    label: '🎰 Creativity & Slot Machine',
    script: 'Creativity = original, practical, meaningful solutions. Not limited to geniuses! Divergent thinking = multiple solutions (wellspring of invention). Convergent = one correct answer. Click SPIN to generate two random objects. Students have 60 seconds to invent a product combining both — give it a name and a one-sentence pitch. After pitches come in, read the best ones aloud. Students vote on their phones for the winner. Read the winning pitch dramatically and celebrate the divergent thinking. Discuss analogy (Bell inventing phone from eardrum analogy), conceptual combination, and conceptual expansion.'
  },
  {
    id: 'drm',
    label: '💭 DRM False Memory',
    script: 'Tell the class to pay close attention to the words that appear. Click Start DRM Task — words will flash one by one on the big screen every 1.2 seconds. All words are related to sleep (bed, rest, dream, tired, etc.) but the word SLEEP never appears. After all words, click Done — the voting screen appears. Students vote on their phones: "Did you see the word SLEEP?" A large percentage will say YES even though it was never shown. This is the DRM paradigm: your brain encodes the gist/theme and confabulates a memory of seeing the theme word itself. Powerful demonstration of how memory works.'
  },
];

const SLOT_ITEMS_POOL = ['☂️ Umbrella', '☕ Coffee Maker', '🦆 Rubber Duck', '📁 Filing Cabinet', '🪣 Garden Hose', '📎 Stapler', '⏰ Alarm Clock', '🧀 Cheese Grater', '🎾 Tennis Racket', '🚦 Traffic Cone', '🍞 Bread Loaf', '🕯️ Candle', '🩴 Flip Flop', '🪥 Toothbrush', '📦 Bubble Wrap', '🥽 Swim Goggles', '🔦 Flashlight', '🖊️ Pen', '🎈 Balloon', '🧲 Magnet'];

export default function PresenterView() {
  const [state, setState] = useState<any>(null);
  const [lilyTimerSeconds, setLilyTimerSeconds] = useState(15);
  const appUrl = import.meta.env.VITE_APP_URL || window.location.origin;

  useEffect(() => {
    socket.on('stateUpdate', (newState: any) => setState(newState));
    return () => { socket.off('stateUpdate'); };
  }, []);

  if (!state) {
    return <div className="p-8 text-white bg-zinc-950 min-h-screen">Connecting...</div>;
  }

  const changeSlide = (slideId: string) => socket.emit('changeSlide', slideId);
  const resetState = () => { if (confirm('Reset all data?')) socket.emit('resetState'); };

  // ── Helpers ──────────────────────────────────────────────────────────────
  const revealRiddle = (id: string) => socket.emit('revealRiddle', id);
  const revealLemon = () => socket.emit('revealLemon');
  const setBrainstormWord = (word: string | null) => socket.emit('setBrainstormWord', word);
  const revealBrainstorm = () => socket.emit('revealBrainstorm');
  const revealCheese = () => socket.emit('revealCheese');
  const startLilyPad = () => socket.emit('startLilyPad', { seconds: lilyTimerSeconds });
  const revealLilyPad = () => socket.emit('revealLilyPad');
  const revealCandleSolution = () => socket.emit('revealCandleSolution');
  const fearFactorNext = () => socket.emit('fearFactorNext');
  const fearFactorReveal = () => socket.emit('fearFactorReveal');
  const spinSlotMachine = () => {
    const pool = SLOT_ITEMS_POOL;
    const i1 = Math.floor(Math.random() * pool.length);
    let i2 = Math.floor(Math.random() * pool.length);
    while (i2 === i1) i2 = Math.floor(Math.random() * pool.length);
    socket.emit('spinSlot', { item1: pool[i1], item2: pool[i2] });
  };
  const featureBicycleDrawing = (idx: number) => socket.emit('featureBicycleDrawing', idx);
  const clearFeaturedBicycle = () => socket.emit('featureBicycleDrawing', null);
  const startDrm = () => socket.emit('startDrm');

  const currentSlide = SLIDES.find(s => s.id === state.slide);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Presenter Control Panel</h1>
            <p className="text-zinc-500 text-sm mt-1">Chapter 7.1 — Thinking, Language & Intelligence</p>
          </div>
          <div className="flex gap-3 items-center">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3">
              <QRCodeSVG value={appUrl} size={80} />
            </div>
            <button onClick={resetState}
              className="px-4 py-2 bg-rose-600/10 text-rose-500 hover:bg-rose-600/20 rounded-lg text-sm font-medium border border-rose-600/20 transition-colors">
              Reset All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Slide List */}
          <div className="lg:col-span-1">
            <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-3">Slides</h2>
            <div className="space-y-2 max-h-[85vh] overflow-y-auto pr-1">
              {SLIDES.map((slide) => (
                <button key={slide.id} onClick={() => changeSlide(slide.id)}
                  className={`w-full p-3 rounded-xl text-left transition-all text-sm border ${state.slide === slide.id
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-[0_0_12px_rgba(79,70,229,0.3)]'
                    : 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300'}`}>
                  {slide.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main Panel */}
          <div className="lg:col-span-3 space-y-5">

            {/* Script */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <h2 className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">Presenter Script</h2>
              <p className="text-zinc-300 leading-relaxed text-base">{currentSlide?.script}</p>
            </div>

            {/* ── SLIDE-SPECIFIC CONTROLS ── */}

            {/* TITLE CONTROLS */}
            {state.slide === 'title' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
                <h2 className="text-amber-400 font-semibold text-sm uppercase tracking-wider">Riddle Reveals</h2>
                <div className="flex gap-3 flex-wrap">
                  <button onClick={() => revealRiddle('chess')}
                    disabled={state.riddles?.chess}
                    className="px-4 py-2 bg-emerald-700/20 hover:bg-emerald-700/40 disabled:opacity-40 text-emerald-400 rounded-lg text-sm border border-emerald-700/30 transition-colors">
                    ♟ Reveal Chess Riddle
                  </button>
                  <button onClick={() => revealRiddle('key')}
                    disabled={state.riddles?.key}
                    className="px-4 py-2 bg-amber-700/20 hover:bg-amber-700/40 disabled:opacity-40 text-amber-400 rounded-lg text-sm border border-amber-700/30 transition-colors">
                    🔑 Reveal Key Riddle
                  </button>
                  <button onClick={() => revealRiddle('airliner')}
                    disabled={state.riddles?.airliner}
                    className="px-4 py-2 bg-rose-700/20 hover:bg-rose-700/40 disabled:opacity-40 text-rose-400 rounded-lg text-sm border border-rose-700/30 transition-colors">
                    ✈️ Reveal Airliner Riddle
                  </button>
                </div>
              </div>
            )}

            {/* BICYCLE CONTROLS */}
            {state.slide === 'bicycle' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
                <h2 className="text-indigo-400 font-semibold text-sm uppercase tracking-wider">
                  Bicycle Drawings ({state.bicycleDrawings?.length || 0} submitted)
                </h2>
                {state.featuredBicycle !== null && state.featuredBicycle !== undefined ? (
                  <button onClick={clearFeaturedBicycle}
                    className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-sm text-white transition-colors">
                    ← Back to Gallery
                  </button>
                ) : (
                  <div className="grid grid-cols-4 gap-3 max-h-[300px] overflow-y-auto">
                    {(state.bicycleDrawings || []).map((drawing: string, idx: number) => (
                      <div key={idx} className="relative group cursor-pointer" onClick={() => featureBicycleDrawing(idx)}>
                        <div className="aspect-square bg-white rounded-lg overflow-hidden">
                          <img src={drawing} className="w-full h-full object-contain" alt={`Drawing ${idx}`} />
                        </div>
                        <div className="absolute inset-0 bg-indigo-500/80 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold">
                          Feature This
                        </div>
                      </div>
                    ))}
                    {(state.bicycleDrawings?.length || 0) === 0 && (
                      <p className="text-zinc-600 text-sm col-span-4">No drawings yet...</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* SENSORY CONTROLS */}
            {state.slide === 'sensory' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
                <h2 className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Sensory Imagery Controls</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-zinc-400 text-xs uppercase tracking-wider">Lemon Test</p>
                    <button onClick={revealLemon} disabled={state.lemonRevealed}
                      className="w-full px-4 py-2 bg-yellow-700/20 hover:bg-yellow-700/40 disabled:opacity-40 text-yellow-400 rounded-lg text-sm border border-yellow-700/30 transition-colors">
                      🍋 Reveal Lemon Reaction
                    </button>
                  </div>
                  <div className="space-y-2">
                    <p className="text-zinc-400 text-xs uppercase tracking-wider">Brainstorm / Green Needle</p>
                    <div className="flex gap-2">
                      <button onClick={() => setBrainstormWord('Brainstorm')}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${state.brainstormWord === 'Brainstorm' ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-indigo-900/20 border-indigo-700/30 text-indigo-400 hover:bg-indigo-700/30'}`}>
                        Show "Brainstorm"
                      </button>
                      <button onClick={() => setBrainstormWord('Green Needle')}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${state.brainstormWord === 'Green Needle' ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-emerald-900/20 border-emerald-700/30 text-emerald-400 hover:bg-emerald-700/30'}`}>
                        Show "Green Needle"
                      </button>
                    </div>
                    <button onClick={revealBrainstorm} disabled={state.brainstormRevealed}
                      className="w-full px-4 py-2 bg-purple-700/20 hover:bg-purple-700/40 disabled:opacity-40 text-purple-400 rounded-lg text-sm border border-purple-700/30 transition-colors">
                      🤯 Reveal Explanation
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* CHEESE CONTROLS */}
            {state.slide === 'cheese' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
                <h2 className="text-amber-400 font-semibold text-sm uppercase tracking-wider">Cheese Puzzle Controls</h2>
                <button onClick={revealCheese} disabled={state.cheeseRevealed}
                  className="px-5 py-2 bg-emerald-700/20 hover:bg-emerald-700/40 disabled:opacity-40 text-emerald-400 rounded-lg text-sm border border-emerald-700/30 transition-colors">
                  🧀 Reveal Answer (8 pieces)
                </button>
              </div>
            )}

            {/* LILY PAD CONTROLS */}
            {state.slide === 'lily-pad' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
                <h2 className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Lily Pad Challenge Controls</h2>
                <div className="flex gap-4 items-end">
                  <div>
                    <p className="text-zinc-500 text-xs mb-1">Timer (seconds)</p>
                    <input type="number" value={lilyTimerSeconds} onChange={e => setLilyTimerSeconds(Number(e.target.value))}
                      min={5} max={60}
                      className="w-24 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white text-sm focus:outline-none focus:border-indigo-500" />
                  </div>
                  <button onClick={startLilyPad}
                    disabled={!!state.lilyPadTimerEnd}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium transition-colors">
                    ⏱ Start Timer!
                  </button>
                  <button onClick={revealLilyPad}
                    className="px-5 py-2 bg-emerald-700/20 hover:bg-emerald-700/40 text-emerald-400 rounded-lg text-sm border border-emerald-700/30 transition-colors">
                    📊 Reveal Answer
                  </button>
                </div>
                <p className="text-zinc-600 text-xs">
                  Answers so far: {Object.values(state.lilyPadAnswers || {}).reduce((a: number, b: any) => a + b, 0)} locked in
                </p>
              </div>
            )}

            {/* BOX-CANDLE CONTROLS */}
            {state.slide === 'box-candle' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
                <h2 className="text-rose-400 font-semibold text-sm uppercase tracking-wider">
                  MacGyver Challenge ({state.candleSolutions?.length || 0} solutions submitted)
                </h2>
                <button onClick={revealCandleSolution} disabled={state.candleRevealed}
                  className="px-5 py-2 bg-rose-700/20 hover:bg-rose-700/40 disabled:opacity-40 text-rose-400 rounded-lg text-sm border border-rose-700/30 transition-colors">
                  🕯️ Reveal Solution
                </button>
              </div>
            )}

            {/* FEAR FACTOR CONTROLS */}
            {state.slide === 'fear-factor' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
                <h2 className="text-rose-400 font-semibold text-sm uppercase tracking-wider">
                  Fear Factor Controls — Round {state.fearFactorRound || 0}/3
                </h2>
                <div className="flex gap-3">
                  <button onClick={fearFactorNext}
                    disabled={(state.fearFactorRound || 0) >= 3}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium transition-colors">
                    {(state.fearFactorRound || 0) === 0 ? '▶ Start Round 1' : `▶ Next Round (${(state.fearFactorRound || 0) + 1})`}
                  </button>
                  <button onClick={fearFactorReveal}
                    className="px-5 py-2 bg-emerald-700/20 hover:bg-emerald-700/40 text-emerald-400 rounded-lg text-sm border border-emerald-700/30 transition-colors">
                    📊 Reveal Results
                  </button>
                </div>
                <div className="text-sm text-zinc-400 space-y-1">
                  <p>Round 1: 🦈 Shark vs 🐄 Cow — Cows: {state.fearFactorPolls?.round1?.cow || 0}, Sharks: {state.fearFactorPolls?.round1?.shark || 0}</p>
                  <p>Round 2: ✈️ Airplane vs 🛁 Bathtub — Planes: {state.fearFactorPolls?.round2?.airplane || 0}, Tubs: {state.fearFactorPolls?.round2?.bathtub || 0}</p>
                  <p>Round 3: 💣 Terrorism vs ⚡ Lightning — Terror: {state.fearFactorPolls?.round3?.terrorism || 0}, Lightning: {state.fearFactorPolls?.round3?.lightning || 0}</p>
                </div>
              </div>
            )}

            {/* CREATIVITY / SLOT MACHINE CONTROLS */}
            {state.slide === 'creativity' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
                <h2 className="text-purple-400 font-semibold text-sm uppercase tracking-wider">Slot Machine Controls</h2>
                <div className="flex gap-3 items-center">
                  <button onClick={spinSlotMachine}
                    className="px-5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-medium transition-colors">
                    🎰 Spin!
                  </button>
                  {state.slotItems && (
                    <span className="text-zinc-400 text-sm">
                      Current: {state.slotItems.item1} + {state.slotItems.item2}
                    </span>
                  )}
                </div>
                {(state.inventionPitches?.length || 0) > 0 && (
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Pitches ({state.inventionPitches.length})</p>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {state.inventionPitches.map((pitch: string, i: number) => (
                        <div key={i} className="flex items-center justify-between bg-zinc-800 rounded-lg px-3 py-2 text-sm">
                          <span className="text-zinc-300">{pitch}</span>
                          <span className="text-yellow-400 text-xs ml-2">👍 {state.inventionVotes?.[i] || 0}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* DRM CONTROLS */}
            {state.slide === 'drm' && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-3">
                <h2 className="text-rose-400 font-semibold text-sm uppercase tracking-wider">DRM Task Controls</h2>
                <div className="flex gap-3">
                  <button onClick={startDrm} disabled={state.drmState !== 'idle'}
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white rounded-lg text-sm font-medium transition-colors">
                    {state.drmState === 'idle' ? '▶ Start DRM Task' : state.drmState === 'playing' ? '⏳ Running...' : '✓ Done'}
                  </button>
                </div>
                <p className="text-zinc-500 text-xs">Words will flash on the big screen. After all 15 words, students vote whether they saw "SLEEP" (which never appears).</p>
              </div>
            )}

            {/* Live Stats */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
              <h2 className="text-zinc-400 font-semibold text-sm uppercase tracking-wider mb-4">Live Stats</h2>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">Mental Rotation</p>
                  <p className="text-emerald-400">Same: {state.polls?.rotation?.same || 0}</p>
                  <p className="text-rose-400">Different: {state.polls?.rotation?.different || 0}</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">Color Poll</p>
                  <p className="text-blue-400">Blue: {state.polls?.color?.blue || 0}</p>
                  <p className="text-emerald-400">Green: {state.polls?.color?.green || 0}</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">K-Words</p>
                  <p className="text-indigo-400">Starts K: {state.polls?.availability?.startK || 0}</p>
                  <p className="text-amber-400">3rd K: {state.polls?.availability?.thirdK || 0}</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">Nine-Dot</p>
                  <p className="text-amber-400">Solved: {state.nineDotSuccesses || 0}</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">Duck-Rabbit</p>
                  <p className="text-zinc-300">Duck: {state.polls?.duckRabbit?.duck || 0}</p>
                  <p className="text-zinc-300">Rabbit: {state.polls?.duckRabbit?.rabbit || 0}</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">DRM (Saw Sleep?)</p>
                  <p className="text-rose-400">Yes: {state.polls?.drm?.yes || 0}</p>
                  <p className="text-emerald-400">No: {state.polls?.drm?.no || 0}</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">Cheese Puzzle</p>
                  <p className="text-zinc-300">6: {state.polls?.cheese?.[6] || 0} | 7: {state.polls?.cheese?.[7] || 0}</p>
                  <p className="text-emerald-400">8✓: {state.polls?.cheese?.[8] || 0}</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">Bicycle Drawings</p>
                  <p className="text-indigo-400">{state.bicycleDrawings?.length || 0} submitted</p>
                </div>
                <div>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mb-1">Candle Solutions</p>
                  <p className="text-orange-400">{state.candleSolutions?.length || 0} submitted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
