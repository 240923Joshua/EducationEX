import React from 'react';
import { motion } from 'framer-motion';
import { Line, Radar, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, RadialLinearScale, Filler, Tooltip, Legend
} from 'chart.js';
import {
  BookOpen, Brain, Trophy, Users, Calendar, Bell, Star, Zap,
  TrendingUp, CheckCircle, Clock, ArrowRight, Flame, Award
} from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import StatCard from '../../components/ui/StatCard';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import ProgressBar from '../../components/ui/ProgressBar';
import { useAuth } from '../../context/AuthContext';
import { LEADERBOARD, ANNOUNCEMENTS, ASSIGNMENTS, NOTIFICATIONS } from '../../services/mockData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, RadialLinearScale, Filler, Tooltip, Legend);

const CHART_OPTS = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#767e87', font: { size: 11 } } } },
  scales: {
    x: { ticks: { color: '#767e87', font: { size: 11 } }, grid: { color: 'rgba(128,128,128,0.12)' } },
    y: { ticks: { color: '#767e87', font: { size: 11 } }, grid: { color: 'rgba(128,128,128,0.12)' } },
  },
};

const UPCOMING_TESTS = [
  { name:'Algorithm Analysis', subject:'Algorithms',        date:'2026-08-15', time:'10:00 AM', daysLeft:14 },
  { name:'DBMS Mid-term',      subject:'Database Mgmt',     date:'2026-08-20', time:'09:00 AM', daysLeft:19 },
  { name:'OS Quiz 3',          subject:'Operating Systems', date:'2026-08-25', time:'11:00 AM', daysLeft:24 },
  { name:'Networks Test',      subject:'Computer Networks', date:'2026-09-01', time:'02:00 PM', daysLeft:31 },
];

const SUBJECT_MARKS = [78, 86, 82, 72, 91, 74];
const SUBJECT_NAMES = ['DSA','Algo','OS','CN','DBMS','DM'];

const BADGES = [
  { name:'Quiz Master',       icon:'🧠', earned:true,  desc:'Completed 10+ quizzes' },
  { name:'Attendance Hero',   icon:'📅', earned:true,  desc:'Above 85% attendance' },
  { name:'Top Scorer',        icon:'🏆', earned:false, desc:'Rank in top 5' },
  { name:'Puzzle King',       icon:'🧩', earned:true,  desc:'Solved 20 puzzles' },
  { name:'Fast Learner',      icon:'⚡', earned:true,  desc:'Completed 3 courses' },
  { name:'Consistent',        icon:'🔥', earned:false, desc:'30-day streak' },
];

const stagger = { animate: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { initial:{ opacity:0, y:20 }, animate:{ opacity:1, y:0 } };

export default function StudentDashboard() {
  const { user } = useAuth();

  const performanceData = {
    labels: ['Sem 1','Sem 2','Sem 3','Sem 4'],
    datasets: [
      { label:'GPA', data:[7.8,8.1,8.2,8.4], borderColor:'#1865f2', backgroundColor:'rgba(24,101,242,0.08)', tension:0.3, fill:true, pointBackgroundColor:'#1865f2' },
      { label:'Avg %', data:[72,76,80,83],    borderColor:'#1f7a58', backgroundColor:'rgba(31,122,88,0.08)', tension:0.3, fill:true, pointBackgroundColor:'#1f7a58' },
    ],
  };

  const subjectData = {
    labels: SUBJECT_NAMES,
    datasets: [{ label:'Marks /100', data:SUBJECT_MARKS, backgroundColor:'#1865f2', borderColor:'#1865f2', borderRadius:4 }],
  };

  const radarData = {
    labels: SUBJECT_NAMES,
    datasets: [{
      label:'Performance', data:[78,86,82,72,91,74],
      borderColor:'#1865f2', backgroundColor:'rgba(24,101,242,0.12)', pointBackgroundColor:'#1865f2',
    }],
  };

  const radarOpts = {
    responsive:true, maintainAspectRatio:false,
    plugins:{ legend:{ display:false } },
    scales:{ r:{ ticks:{ color:'#767e87', backdropColor:'transparent', font:{size:10} }, grid:{ color:'rgba(128,128,128,0.15)' }, pointLabels:{ color:'#767e87', font:{size:11} } } },
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <MainLayout>
      <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-6 max-w-screen-xl">

        {/* Welcome */}
        <motion.div variants={fadeUp} className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="text-white/50 text-sm">{greeting} 👋</p>
            <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
            <p className="text-white/40 text-sm mt-1">
              Semester {user?.semester} · {user?.department} · Roll: {user?.rollNo}
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 glass-card rounded-xl">
            <Flame size={18} className="text-amber-400" />
            <div>
              <p className="text-xs text-white/40">Current Streak</p>
              <p className="text-sm font-bold text-white">12 Days 🔥</p>
            </div>
          </div>
        </motion.div>

        {/* Stat Cards */}
        <motion.div variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Attendance" value={`${user?.attendance || 87.5}%`} icon={CheckCircle} iconBg="bg-emerald-500/20" iconColor="text-emerald-400" trend="up" trendValue="+2.1%" subtitle="This semester" />
          <StatCard title="GPA" value={user?.gpa || 8.4} suffix="/10" icon={TrendingUp} iconBg="bg-primary-500/20" iconColor="text-primary-400" trend="up" trendValue="+0.3" subtitle="Cumulative" />
          <StatCard title="Quizzes Taken" value={12} icon={Brain} iconBg="bg-violet-500/20" iconColor="text-violet-400" trend="up" trendValue="+3 this week" subtitle="Avg score 82%" />
          <StatCard title="Rank" value="#7" icon={Trophy} iconBg="bg-amber-500/20" iconColor="text-amber-400" trend="up" trendValue="↑2 positions" subtitle="Out of 248 students" />
        </motion.div>

        {/* Charts Row */}
        <motion.div variants={fadeUp} className="grid lg:grid-cols-5 gap-4">
          {/* Performance Trend */}
          <Card className="lg:col-span-3 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="section-title text-base">Performance Trend</p>
                <p className="section-subtitle text-xs">GPA & Score over semesters</p>
              </div>
              <Badge variant="primary">4 Semesters</Badge>
            </div>
            <div className="h-52">
              <Line data={performanceData} options={CHART_OPTS} />
            </div>
          </Card>

          {/* Upcoming Tests */}
          <Card className="lg:col-span-2 p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="section-title text-base">Upcoming Tests</p>
              <Clock size={16} className="text-white/30" />
            </div>
            <div className="space-y-3">
              {UPCOMING_TESTS.map(test => (
                <div key={test.name} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/8 transition-colors">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0
                    ${test.daysLeft <= 7 ? 'bg-rose-500/20 text-rose-300' : test.daysLeft <= 14 ? 'bg-amber-500/20 text-amber-300' : 'bg-primary-500/20 text-primary-300'}`}>
                    {test.daysLeft}d
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{test.name}</p>
                    <p className="text-xs text-white/40">{test.subject} · {test.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Subject Performance + Radar */}
        <motion.div variants={fadeUp} className="grid lg:grid-cols-5 gap-4">
          <Card className="lg:col-span-3 p-5">
            <p className="section-title text-base mb-4">Subject-wise Marks</p>
            <div className="h-48">
              <Bar data={subjectData} options={CHART_OPTS} />
            </div>
          </Card>
          <Card className="lg:col-span-2 p-5">
            <p className="section-title text-base mb-4">Performance Radar</p>
            <div className="h-48">
              <Radar data={radarData} options={radarOpts} />
            </div>
          </Card>
        </motion.div>

        {/* Leaderboard + Badges + Announcements */}
        <motion.div variants={fadeUp} className="grid lg:grid-cols-3 gap-4">

          {/* Leaderboard */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="section-title text-base">Leaderboard</p>
              <Trophy size={16} className="text-amber-400" />
            </div>
            <div className="space-y-2">
              {LEADERBOARD.slice(0, 5).map(s => (
                <div key={s.id} className={`flex items-center gap-3 p-2 rounded-xl transition-colors ${s.id === 's1' ? 'bg-primary-500/10 border border-primary-500/20' : 'hover:bg-white/5'}`}>
                  <span className={`w-6 text-center text-sm font-bold ${s.rank <= 3 ? ['text-amber-400','text-white/60','text-amber-700'][s.rank-1] : 'text-white/30'}`}>
                    {s.rank <= 3 ? ['🥇','🥈','🥉'][s.rank-1] : s.rank}
                  </span>
                  <Avatar name={s.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{s.name}</p>
                    <p className="text-xs text-white/40">{s.score}%</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Badges */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="section-title text-base">Achievements</p>
              <Award size={16} className="text-primary-400" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {BADGES.map(b => (
                <div key={b.name} className={`p-3 rounded-xl text-center transition-all ${b.earned ? 'bg-primary-500/10 border border-primary-500/20' : 'bg-white/5 opacity-40'}`}>
                  <span className="text-2xl">{b.icon}</span>
                  <p className="text-xs font-semibold text-white mt-1">{b.name}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Announcements */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="section-title text-base">Announcements</p>
              <Bell size={16} className="text-white/30" />
            </div>
            <div className="space-y-3">
              {ANNOUNCEMENTS.map(a => (
                <div key={a.id} className="p-3 bg-white/5 rounded-xl hover:bg-white/8 transition-colors">
                  <div className="flex items-start gap-2 mb-1">
                    <Badge variant={a.priority === 'high' ? 'danger' : 'warning'} size="sm">{a.priority}</Badge>
                    <span className="text-xs text-white/40">{a.date}</span>
                  </div>
                  <p className="text-sm font-semibold text-white leading-snug">{a.title}</p>
                  <p className="text-xs text-white/50 mt-1 line-clamp-2">{a.content}</p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={fadeUp}>
          <p className="section-title text-base mb-3">Quick Actions</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label:'Take a Quiz',        icon:'🧠', to:'/student/quizzes',   color:'from-primary-600/30' },
              { label:'View Marks',         icon:'📊', to:'/student/marks',     color:'from-emerald-600/30' },
              { label:'Download Report',    icon:'📄', to:'/student/reports',   color:'from-violet-600/30'  },
              { label:'AI Tutor',           icon:'🤖', to:'/student/ai-tutor',  color:'from-amber-600/30'   },
              { label:'View Events',        icon:'🎯', to:'/student/events',    color:'from-rose-600/30'    },
            ].map(q => (
              <a key={q.label} href={q.to}
                className={`bg-gradient-to-br ${q.color} to-transparent border border-white/10 rounded-2xl p-4 text-center hover:scale-[1.03] transition-all hover:border-white/20 cursor-pointer group`}>
                <span className="text-3xl block mb-2">{q.icon}</span>
                <span className="text-xs font-semibold text-white/70 group-hover:text-white">{q.label}</span>
              </a>
            ))}
          </div>
        </motion.div>

      </motion.div>
    </MainLayout>
  );
}
