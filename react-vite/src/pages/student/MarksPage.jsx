import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';
import { BarChart3, Download, TrendingUp } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import { useData } from '../../context/DataStore';
import { useAuth } from '../../context/AuthContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const GRADE_COLORS = { 'A+':'text-emerald-400','A':'text-teal-400','B+':'text-yellow-400','B':'text-amber-400','C':'text-rose-400' };
const GRADE_BADGE  = { 'A+':'success','A':'success','B+':'warning','B':'warning','C':'danger' };

const CHART_OPTS = {
  responsive:true, maintainAspectRatio:false,
  plugins:{ legend:{ display:false } },
  scales:{
    x:{ ticks:{ color:'rgba(255,255,255,0.4)', font:{size:11} }, grid:{ color:'rgba(255,255,255,0.04)' } },
    y:{ ticks:{ color:'rgba(255,255,255,0.4)', font:{size:11} }, grid:{ color:'rgba(255,255,255,0.04)' }, min:0, max:100 },
  }
};

export default function MarksPage() {
  const { user } = useAuth();
  const { marks: allMarks, attendance: allAttendance } = useData();
  const studentId = user?.id || 's1';
  const marks = allMarks[studentId] || allMarks['s1'] || [];
  const attendance = allAttendance[studentId] || allAttendance['s1'] || [];

  const avgMark = marks.length ? Math.round(marks.reduce((a,m)=>a+m.total,0)/marks.length) : 0;
  const gpa = (avgMark / 10).toFixed(1);

  const barData = {
    labels: marks.map(m => m.name.split(' ').slice(-1)[0]),
    datasets:[{ label:'Total Marks', data:marks.map(m=>m.total), backgroundColor:marks.map(m=>m.total>=85?'rgba(16,185,129,0.7)':m.total>=70?'rgba(99,102,241,0.7)':'rgba(245,158,11,0.7)'), borderRadius:6 }],
  };

  const doughnutData = {
    labels:['A+ (≥90)','A (≥80)','B+ (≥70)','B (≥60)'],
    datasets:[{ data:[1,2,2,1], backgroundColor:['#10b981','#6366f1','#f59e0b','#f97316'], borderWidth:0 }],
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">My Marks</h2>
            <p className="text-white/50 text-sm mt-1">Academic performance and grade breakdown</p>
          </div>
          <div className="flex items-center gap-3">
            <select value={semester} onChange={e=>setSemester(+e.target.value)} className="input-field w-36 py-2">
              {[1,2,3,4,5,6,7,8].map(s=><option key={s} value={s}>Semester {s}</option>)}
            </select>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600/20 border border-primary-500/20 text-primary-300 text-sm font-medium hover:bg-primary-600/30 transition-colors">
              <Download size={15}/> Export
            </button>
          </div>
        </div>

        {/* Summary bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label:'Average Marks', value:`${avgMark}/100`, color:'text-primary-400', bg:'bg-primary-500/10' },
            { label:'GPA',           value:gpa,              color:'text-emerald-400', bg:'bg-emerald-500/10' },
            { label:'Grade',         value:'A',              color:'text-teal-400',    bg:'bg-teal-500/10' },
            { label:'Class Rank',    value:'#7',             color:'text-amber-400',   bg:'bg-amber-500/10' },
          ].map(s=>(
            <div key={s.label} className={`glass-card p-4 text-center ${s.bg}`}>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-white/50 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-4">
          <Card className="lg:col-span-2 p-5">
            <p className="text-base font-bold text-white mb-4">Subject-wise Marks Comparison</p>
            <div className="h-52">
              <Bar data={barData} options={CHART_OPTS} />
            </div>
          </Card>
          <Card className="p-5">
            <p className="text-base font-bold text-white mb-4">Grade Distribution</p>
            <div className="h-40">
              <Doughnut data={doughnutData} options={{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ labels:{ color:'rgba(255,255,255,0.5)', font:{size:11} } } } }} />
            </div>
          </Card>
        </div>

        {/* Marks Table */}
        <Card className="p-5">
          <p className="text-base font-bold text-white mb-4">Detailed Marks — Semester {semester}</p>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject</th><th>Code</th>
                  <th>Internal <span className="text-white/30 font-normal">/25</span></th>
                  <th>Assignment <span className="text-white/30 font-normal">/15</span></th>
                  <th>Midterm <span className="text-white/30 font-normal">/20</span></th>
                  <th>Endterm <span className="text-white/30 font-normal">/40</span></th>
                  <th>Total <span className="text-white/30 font-normal">/100</span></th>
                  <th>Grade</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {marks.map(m=>(
                  <tr key={m.subjectId}>
                    <td className="font-medium text-white">{m.name}</td>
                    <td><span className="text-xs text-white/40 font-mono">{m.subjectId.toUpperCase()}</span></td>
                    <td>{m.internal}</td>
                    <td>{m.assignment}</td>
                    <td>{m.midterm}</td>
                    <td>{m.endterm}</td>
                    <td className="font-bold text-white">{m.total}</td>
                    <td><Badge variant={GRADE_BADGE[m.grade]}>{m.grade}</Badge></td>
                    <td className="w-28">
                      <ProgressBar value={m.total} color={m.total>=85?'bg-emerald-500':m.total>=70?'bg-primary-500':'bg-amber-500'} showValue={false} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Attendance */}
        <Card className="p-5">
          <p className="text-base font-bold text-white mb-4">Attendance Breakdown</p>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead><tr><th>Subject</th><th>Present</th><th>Total</th><th>Percentage</th><th>Status</th></tr></thead>
              <tbody>
                {attendance.map(a=>(
                  <tr key={a.subjectId}>
                    <td className="font-medium text-white">{a.name}</td>
                    <td className="text-emerald-400 font-semibold">{a.present}</td>
                    <td>{a.total}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className={`font-bold ${a.percentage>=85?'text-emerald-400':a.percentage>=75?'text-amber-400':'text-rose-400'}`}>{a.percentage.toFixed(1)}%</span>
                        <ProgressBar value={a.percentage} color={a.percentage>=85?'bg-emerald-500':a.percentage>=75?'bg-amber-500':'bg-rose-500'} showValue={false} size="sm" className="w-20" />
                      </div>
                    </td>
                    <td>
                      <Badge variant={a.percentage>=85?'success':a.percentage>=75?'warning':'danger'}>
                        {a.percentage>=85?'Good':a.percentage>=75?'Low Risk':'Alert'}
                      </Badge>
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
