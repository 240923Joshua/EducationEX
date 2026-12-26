import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Clock, Star, Trophy, ChevronRight, CheckCircle, Lock } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Tabs from '../../components/ui/Tabs';
import Avatar from '../../components/ui/Avatar';
import { useData } from '../../context/DataStore';
import { useAuth } from '../../context/AuthContext';
import { LEADERBOARD } from '../../services/mockData';

const DIFF_COLORS = { easy:'success', medium:'warning', hard:'danger' };

export default function QuizzesPage() {
  const [tab, setTab] = useState('all');
  const navigate = useNavigate();
  const { quizzes: QUIZZES, attempts: QUIZ_ATTEMPTS } = useData();
  const { user } = useAuth();

  // Filter attempts by current student
  const myAttempts = QUIZ_ATTEMPTS.filter(a => !user || a.studentId === user.id);


  const attemptedIds = myAttempts.map(a => a.quizId);

  const filtered = QUIZZES.filter(q => {
    if (tab === 'completed') return attemptedIds.includes(q.id);
    if (tab === 'available') return !attemptedIds.includes(q.id) && q.status === 'available';
    if (tab === 'upcoming')  return q.status === 'upcoming';
    return true;
  });

  const getAttempt = (id) => myAttempts.find(a => a.quizId === id);

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">Quizzes</h2>
          <p className="text-white/50 text-sm mt-1">Test your knowledge with timed quizzes and compete on the leaderboard</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label:'Available', value: QUIZZES.filter(q=>q.status==='available'&&!attemptedIds.includes(q.id)).length, color:'text-emerald-400', bg:'bg-emerald-500/10' },
            { label:'Completed', value: QUIZ_ATTEMPTS.length, color:'text-primary-400', bg:'bg-primary-500/10' },
            { label:'Avg Score', value:'82%', color:'text-amber-400', bg:'bg-amber-500/10' },
            { label:'Best Rank', value:'#7', color:'text-violet-400', bg:'bg-violet-500/10' },
          ].map(s => (
            <div key={s.label} className={`glass-card p-4 text-center ${s.bg} border-0`}>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-white/50 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <Tabs
          tabs={[
            { id:'all', label:'All Quizzes' },
            { id:'available', label:'Available', count: QUIZZES.filter(q=>q.status==='available'&&!attemptedIds.includes(q.id)).length },
            { id:'completed', label:'Completed', count: QUIZ_ATTEMPTS.length },
            { id:'upcoming',  label:'Upcoming' },
          ]}
          activeTab={tab}
          onChange={setTab}
        />

        {/* Quiz cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((quiz, i) => {
            const attempt = getAttempt(quiz.id);
            const isUpcoming = quiz.status === 'upcoming';
            return (
              <motion.div key={quiz.id} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.05 }}>
                <Card hover className="p-5 flex flex-col gap-4 h-full">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="font-semibold text-white leading-snug">{quiz.title}</p>
                      <p className="text-xs text-white/50 mt-1">{quiz.subject}</p>
                    </div>
                    {isUpcoming
                      ? <Lock size={16} className="text-white/30 shrink-0 mt-1" />
                      : <Badge variant={DIFF_COLORS[quiz.difficulty]}>{quiz.difficulty}</Badge>
                    }
                  </div>

                  <div className="flex items-center gap-4 text-xs text-white/50">
                    <span className="flex items-center gap-1"><Brain size={13}/> {quiz.questions.length} questions</span>
                    <span className="flex items-center gap-1"><Clock size={13}/> {quiz.duration} min</span>
                    <span className="flex items-center gap-1"><Star size={13}/> {quiz.totalMarks} marks</span>
                  </div>

                  {attempt && (
                    <div className="flex items-center justify-between p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                      <div className="flex items-center gap-2">
                        <CheckCircle size={16} className="text-emerald-400" />
                        <span className="text-xs font-semibold text-emerald-300">Completed</span>
                      </div>
                      <span className="text-sm font-bold text-white">{attempt.percentage}%</span>
                    </div>
                  )}

                  {isUpcoming && (
                    <div className="flex items-center gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                      <Clock size={14} className="text-amber-400" />
                      <span className="text-xs text-amber-300">Scheduled: {quiz.scheduledDate}</span>
                    </div>
                  )}

                  {!isUpcoming && (
                    <button
                      onClick={() => navigate(`/student/quizzes/${quiz.id}`)}
                      className="mt-auto flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all
                        bg-primary-600/20 hover:bg-primary-600/30 text-primary-300 border border-primary-500/20 hover:border-primary-500/40"
                    >
                      {attempt ? 'Retake Quiz' : 'Start Quiz'} <ChevronRight size={15} />
                    </button>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Leaderboard */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-base font-bold text-white">Quiz Leaderboard</p>
            <Trophy size={18} className="text-amber-400" />
          </div>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr>
                <th>Rank</th><th>Student</th><th>Department</th><th>Score</th><th>Quizzes</th><th>Badges</th>
              </tr></thead>
              <tbody>
                {LEADERBOARD.map(s => (
                  <tr key={s.id} className={s.id==='s1'?'bg-primary-500/5':''}>
                    <td>
                      <span className={`font-bold ${s.rank<=3?'text-amber-400':'text-white/50'}`}>
                        {s.rank<=3?['🥇','🥈','🥉'][s.rank-1]:s.rank}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar name={s.name} size="xs" />
                        <span className={s.id==='s1'?'text-primary-300 font-semibold':''}>{s.name}</span>
                        {s.id==='s1'&&<Badge variant="primary" size="sm">You</Badge>}
                      </div>
                    </td>
                    <td><span className="text-white/50">{s.dept}</span></td>
                    <td><span className="font-semibold text-emerald-400">{s.score}%</span></td>
                    <td>{s.quizzes}</td>
                    <td>
                      <div className="flex gap-0.5">{Array.from({length:s.badges}).map((_,i)=><Star key={i} size={12} className="text-amber-400 fill-amber-400"/>)}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
