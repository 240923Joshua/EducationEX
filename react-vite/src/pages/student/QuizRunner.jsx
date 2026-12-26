import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Flag, ChevronLeft, ChevronRight, CheckCircle, XCircle, Trophy, ArrowLeft } from 'lucide-react';
import { useData } from '../../context/DataStore';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';

export default function QuizRunner() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quizzes, submitQuizAttempt } = useData();
  const { user } = useAuth();
  const quiz = quizzes.find(q => q.id === id) || quizzes[0];

  const [current, setCurrent]         = useState(0);
  const [answers, setAnswers]         = useState({});
  const [flagged, setFlagged]         = useState(new Set());
  const [timeLeft, setTimeLeft]       = useState(quiz.duration * 60);
  const [submitted, setSubmitted]     = useState(false);
  const [showResult, setShowResult]   = useState(false);
  const [showReview, setShowReview]   = useState(false);

  // Countdown
  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setTimeLeft(s => { if (s <= 1) { handleSubmit(); return 0; } return s-1; }), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const fmt = (s) => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

  const handleAnswer = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers(a => ({ ...a, [qIdx]: optIdx }));
  };

  const toggleFlag = () => {
    setFlagged(f => { const n = new Set(f); n.has(current) ? n.delete(current) : n.add(current); return n; });
  };

  const calcScore = useCallback(() => {
    return quiz.questions.reduce((acc, q, i) =>
      answers[i] === q.correctAnswer ? acc + (quiz.totalMarks / quiz.questions.length) : acc, 0);
  }, [answers, quiz]);

  const handleSubmit = useCallback(() => {
    const sc = calcScore();
    const p  = Math.round((sc / quiz.totalMarks) * 100);
    const g  = p >= 90 ? 'A+' : p >= 80 ? 'A' : p >= 70 ? 'B+' : p >= 60 ? 'B' : 'C';
    const elapsed = quiz.duration * 60 - timeLeft;
    submitQuizAttempt({
      quizId: quiz.id,
      studentId: user?.id || 's1',
      score: sc,
      totalMarks: quiz.totalMarks,
      percentage: p,
      grade: g,
      timeTaken: Math.floor(elapsed / 60),
    });
    setSubmitted(true);
    setShowResult(true);
  }, [calcScore, quiz, timeLeft, user, submitQuizAttempt]);

  const score = calcScore();
  const pct   = Math.round((score / quiz.totalMarks) * 100);
  const grade = pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B+' : pct >= 60 ? 'B' : 'C';

  const q = quiz.questions[current];

  if (showResult) return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
      <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} className="w-full max-w-lg glass-card p-8 text-center space-y-6">
        <div className={`w-24 h-24 rounded-full flex flex-col items-center justify-center mx-auto border-4 text-2xl font-black
          ${pct >= 80 ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300' : pct >= 60 ? 'border-amber-500 bg-amber-500/20 text-amber-300' : 'border-rose-500 bg-rose-500/20 text-rose-300'}`}>
          {pct}%
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Quiz Complete!</h2>
          <p className="text-white/50 text-sm mt-1">Grade: <span className="font-bold text-white">{grade}</span> · {quiz.title}</p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3">
            <p className="text-xl font-bold text-emerald-400">{Object.keys(answers).filter(i=>answers[i]===quiz.questions[i]?.correctAnswer).length}</p>
            <p className="text-xs text-white/50 mt-1">Correct</p>
          </div>
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-3">
            <p className="text-xl font-bold text-rose-400">{quiz.questions.length - Object.keys(answers).filter(i=>answers[i]===quiz.questions[i]?.correctAnswer).length}</p>
            <p className="text-xs text-white/50 mt-1">Incorrect</p>
          </div>
          <div className="bg-primary-500/10 border border-primary-500/20 rounded-xl p-3">
            <p className="text-xl font-bold text-primary-400">{Math.round(score)}</p>
            <p className="text-xs text-white/50 mt-1">Points</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="flex-1" onClick={() => navigate('/student/quizzes')}>← Back to Quizzes</Button>
          <Button variant="primary" className="flex-1" onClick={() => setShowReview(true)}>Review Answers</Button>
        </div>
      </motion.div>

      {/* Review Modal */}
      <Modal isOpen={showReview} onClose={() => setShowReview(false)} title="Answer Review" size="lg">
        <div className="space-y-4">
          {quiz.questions.map((q, i) => {
            const userAns = answers[i];
            const isCorrect = userAns === q.correctAnswer;
            return (
              <div key={q.id} className={`p-4 rounded-xl border ${isCorrect ? 'bg-emerald-500/8 border-emerald-500/20' : 'bg-rose-500/8 border-rose-500/20'}`}>
                <div className="flex gap-2 mb-3">
                  {isCorrect ? <CheckCircle size={16} className="text-emerald-400 shrink-0 mt-0.5" /> : <XCircle size={16} className="text-rose-400 shrink-0 mt-0.5" />}
                  <p className="text-sm font-semibold text-white">Q{i+1}. {q.question}</p>
                </div>
                <div className="space-y-1.5 ml-6">
                  {q.options.map((opt, oi) => (
                    <p key={oi} className={`text-sm px-3 py-1.5 rounded-lg ${oi===q.correctAnswer?'bg-emerald-500/20 text-emerald-300 font-medium':oi===userAns&&!isCorrect?'bg-rose-500/20 text-rose-300':'text-white/50'}`}>
                      {oi===q.correctAnswer?'✓':oi===userAns&&!isCorrect?'✗':''} {opt}
                    </p>
                  ))}
                </div>
                <p className="text-xs text-white/50 ml-6 mt-2 italic">💡 {q.explanation}</p>
              </div>
            );
          })}
        </div>
      </Modal>
    </div>
  );

  return (
    <div className="min-h-screen bg-mesh flex">
      {/* Sidebar question navigator */}
      <div className="w-56 bg-surface-900/80 border-r border-white/8 p-4 flex flex-col gap-4 shrink-0 hidden lg:flex">
        <div>
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Questions</p>
          <div className="grid grid-cols-4 gap-1.5">
            {quiz.questions.map((_,i) => (
              <button key={i} onClick={() => setCurrent(i)}
                className={`h-8 w-8 rounded-lg text-xs font-bold transition-all
                  ${i===current?'bg-primary-600 text-white':answers[i]!==undefined?'bg-emerald-600/30 text-emerald-300':flagged.has(i)?'bg-amber-600/30 text-amber-300':'bg-white/10 text-white/50 hover:bg-white/15'}`}>
                {i+1}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2 text-xs text-white/40 mt-auto">
          <div className="flex items-center gap-2"><span className="w-3 h-3 bg-emerald-600/50 rounded" /> Answered</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 bg-amber-600/50 rounded" /> Flagged</div>
          <div className="flex items-center gap-2"><span className="w-3 h-3 bg-white/15 rounded" /> Unanswered</div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-surface-900/60 backdrop-blur-xl border-b border-white/8 px-6 py-4 flex items-center gap-4">
          <button onClick={() => navigate('/student/quizzes')} className="text-white/40 hover:text-white"><ArrowLeft size={20}/></button>
          <div className="flex-1">
            <p className="font-semibold text-white">{quiz.title}</p>
            <p className="text-xs text-white/40">{quiz.subject} · {quiz.questions.length} questions</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
            <Clock size={16} className={timeLeft < 60 ? 'text-rose-400 animate-pulse' : 'text-white/50'} />
            <span className={`font-mono font-bold text-lg ${timeLeft < 60 ? 'text-rose-400' : 'text-white'}`}>{fmt(timeLeft)}</span>
          </div>
          <div className="w-32 bg-white/10 rounded-full h-1.5 hidden sm:block">
            <div className="bg-primary-500 h-1.5 rounded-full transition-all" style={{ width:`${((current+1)/quiz.questions.length)*100}%` }} />
          </div>
        </div>

        {/* Question */}
        <div className="flex-1 flex items-start justify-center p-6">
          <div className="w-full max-w-2xl space-y-6">
            <AnimatePresence mode="wait">
              <motion.div key={current} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} transition={{ duration:0.2 }}>
                <div className="glass-card p-6 space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <span className="text-xs text-primary-400 font-semibold">Question {current+1} of {quiz.questions.length}</span>
                      <p className="text-lg font-semibold text-white mt-2 leading-relaxed">{q.question}</p>
                    </div>
                    <button onClick={toggleFlag} title="Flag question"
                      className={`p-2 rounded-xl transition-colors shrink-0 ${flagged.has(current)?'bg-amber-500/20 text-amber-400':'text-white/30 hover:text-amber-400 hover:bg-amber-500/10'}`}>
                      <Flag size={18}/>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {q.options.map((opt, i) => {
                      const selected = answers[current] === i;
                      return (
                        <motion.button key={i} whileHover={{ scale:1.01 }} whileTap={{ scale:0.99 }}
                          onClick={() => handleAnswer(current, i)}
                          className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all
                            ${selected?'bg-primary-600/20 border-primary-500/50 text-white':'bg-white/5 border-white/10 text-white/70 hover:bg-white/8 hover:border-white/20 hover:text-white'}`}>
                          <span className={`inline-flex w-6 h-6 rounded-lg text-xs font-bold mr-3 items-center justify-center shrink-0
                            ${selected?'bg-primary-500 text-white':'bg-white/10 text-white/50'}`}>
                            {['A','B','C','D'][i]}
                          </span>
                          {opt}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button variant="secondary" icon={<ChevronLeft size={16}/>} onClick={() => setCurrent(c => Math.max(0, c-1))} disabled={current===0}>Previous</Button>
              {current === quiz.questions.length - 1 ? (
                <Button variant="accent" onClick={handleSubmit}>Submit Quiz ✓</Button>
              ) : (
                <Button variant="primary" onClick={() => setCurrent(c => Math.min(quiz.questions.length-1, c+1))}>
                  Next <ChevronRight size={16}/>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
