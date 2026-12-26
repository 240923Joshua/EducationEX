import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Puzzle, Star, Zap, CheckCircle, XCircle, Trophy, Flame } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Tabs from '../../components/ui/Tabs';
import Button from '../../components/ui/Button';
import { APTITUDE_PUZZLES } from '../../services/mockData';

const TYPE_LABELS = { number_series:'Number Series', logical_reasoning:'Logical Reasoning', blood_relation:'Blood Relations', direction_sense:'Direction Sense', pattern:'Pattern Recognition' };
const TYPE_ICONS  = { number_series:'🔢', logical_reasoning:'🧩', blood_relation:'👨‍👩‍👧', direction_sense:'🧭', pattern:'🔷' };
const DIFF_COLORS = { easy:'success', medium:'warning', hard:'danger' };

export default function PuzzlesPage() {
  const [tab, setTab]           = useState('all');
  const [solved, setSolved]     = useState(new Set(['p1','p4','p6']));
  const [points, setPoints]     = useState(40);
  const [streak, setStreak]     = useState(3);
  const [activePuzzle, setActive] = useState(null);
  const [selected, setSelected]   = useState(null);
  const [result, setResult]       = useState(null);

  const filtered = APTITUDE_PUZZLES.filter(p => {
    if (tab === 'solved')   return solved.has(p.id);
    if (tab === 'unsolved') return !solved.has(p.id);
    if (tab !== 'all')      return p.type === tab;
    return true;
  });

  const openPuzzle = (p) => { setActive(p); setSelected(null); setResult(null); };

  const submitAnswer = () => {
    if (selected === null) return;
    const correct = selected === activePuzzle.answer;
    setResult(correct);
    if (correct && !solved.has(activePuzzle.id)) {
      setSolved(s => new Set([...s, activePuzzle.id]));
      setPoints(p => p + activePuzzle.points);
      setStreak(s => s + 1);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Aptitude Puzzles</h2>
            <p className="text-white/50 text-sm mt-1">Sharpen your reasoning with daily challenges</p>
          </div>
          {/* Streak/Points sidebar info */}
          <div className="flex gap-3">
            <div className="glass-card px-4 py-3 flex items-center gap-2">
              <Flame size={18} className="text-amber-400" />
              <div><p className="text-xs text-white/40">Streak</p><p className="text-sm font-bold text-white">{streak} days</p></div>
            </div>
            <div className="glass-card px-4 py-3 flex items-center gap-2">
              <Zap size={18} className="text-primary-400" />
              <div><p className="text-xs text-white/40">Points</p><p className="text-sm font-bold text-white">{points}</p></div>
            </div>
            <div className="glass-card px-4 py-3 flex items-center gap-2">
              <Trophy size={18} className="text-amber-400" />
              <div><p className="text-xs text-white/40">Rank</p><p className="text-sm font-bold text-white">#7</p></div>
            </div>
          </div>
        </div>

        <Tabs
          tabs={[
            { id:'all',              label:'All' },
            { id:'number_series',    label:'Numbers' },
            { id:'logical_reasoning',label:'Logical' },
            { id:'blood_relation',   label:'Blood Rel.' },
            { id:'direction_sense',  label:'Direction' },
            { id:'pattern',          label:'Pattern' },
            { id:'solved',           label:'Solved', count: solved.size },
            { id:'unsolved',         label:'Pending' },
          ]}
          activeTab={tab}
          onChange={setTab}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.04 }}>
              <Card hover className="p-4 flex flex-col gap-3 cursor-pointer" onClick={() => openPuzzle(p)}>
                <div className="flex items-start justify-between">
                  <span className="text-2xl">{TYPE_ICONS[p.type]}</span>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant={DIFF_COLORS[p.difficulty]}>{p.difficulty}</Badge>
                    {solved.has(p.id) && <Badge variant="success" size="sm">✓ Solved</Badge>}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-white/40 font-medium">{TYPE_LABELS[p.type]}</p>
                  <p className="text-sm font-semibold text-white mt-1 line-clamp-2">{p.question}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {Array.from({length:3}).map((_,i)=>(
                      <Star key={i} size={12} className={i < ({easy:1,medium:2,hard:3}[p.difficulty]) ? 'text-amber-400 fill-amber-400' : 'text-white/20'} />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-primary-400">+{p.points} pts</span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Puzzle Modal */}
        <Modal isOpen={!!activePuzzle} onClose={() => setActive(null)} title={activePuzzle ? TYPE_LABELS[activePuzzle?.type] : ''} size="md">
          {activePuzzle && (
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{TYPE_ICONS[activePuzzle.type]}</span>
                <div>
                  <Badge variant={DIFF_COLORS[activePuzzle.difficulty]} className="mb-1">{activePuzzle.difficulty}</Badge>
                  <p className="text-xs text-white/40">+{activePuzzle.points} points</p>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-base font-semibold text-white leading-relaxed">{activePuzzle.question}</p>
              </div>

              <div className="space-y-2">
                {activePuzzle.options.map((opt, i) => {
                  let cls = 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10';
                  if (result !== null) {
                    if (i === activePuzzle.answer) cls = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300';
                    else if (i === selected) cls = 'bg-rose-500/20 border-rose-500/40 text-rose-300';
                    else cls = 'bg-white/5 border-white/5 text-white/30';
                  } else if (i === selected) {
                    cls = 'bg-primary-500/20 border-primary-500/40 text-white';
                  }
                  return (
                    <button key={i} disabled={result !== null}
                      onClick={() => setSelected(i)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${cls}`}>
                      <span className="w-6 h-6 inline-flex items-center justify-center bg-white/10 rounded-md text-xs font-bold mr-3">{['A','B','C','D'][i]}</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {result === null ? (
                <Button variant="primary" className="w-full" onClick={submitAnswer} disabled={selected === null}>
                  Submit Answer
                </Button>
              ) : (
                <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} className={`p-4 rounded-xl border ${result?'bg-emerald-500/10 border-emerald-500/20':'bg-rose-500/10 border-rose-500/20'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {result ? <CheckCircle size={18} className="text-emerald-400"/> : <XCircle size={18} className="text-rose-400"/>}
                    <p className="font-semibold text-white">{result?`Correct! +${activePuzzle.points} points 🎉`:'Incorrect! Better luck next time.'}</p>
                  </div>
                  <p className="text-sm text-white/60">💡 {activePuzzle.explanation}</p>
                  <Button variant="secondary" className="mt-3 w-full" onClick={() => setActive(null)}>Close</Button>
                </motion.div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </MainLayout>
  );
}
