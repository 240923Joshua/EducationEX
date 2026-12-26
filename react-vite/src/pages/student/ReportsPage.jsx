import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Eye, CheckCircle, Star, Plus } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import { useData } from '../../context/DataStore';
import { useAuth } from '../../context/AuthContext';

const GRADE_COLOR = { 'A+': 'emerald', A: 'teal', 'B+': 'amber', B: 'orange', C: 'rose' };

export default function ReportsPage() {
  const { user } = useAuth();
  const { reports } = useData();
  const [viewReport, setViewReport] = useState(null);

  // Show reports for the logged-in student, or all if admin
  const myReports = user?.role === 'student'
    ? reports.filter(r => r.studentId === user.id || r.rollNo === user.rollNo)
    : reports;

  const handleDownload = (r) => {
    // Build a simple text report and download it
    const content = `
EducationEX — Academic Report
==============================
Student:    ${r.studentName}
Roll No:    ${r.rollNo}
Department: ${r.dept}
Semester:   ${r.semester}
Date:       ${r.date}
Issued By:  ${r.teacherName}
Overall Grade: ${r.grade}

Attendance:    ${r.attendance}%
Assignment:    ${r.assignmentScore}/15
Quiz Score:    ${r.quizScore}/50

Strengths:
${r.strengths}

Areas for Improvement:
${r.weaknesses}

Teacher's Remarks:
${r.remarks}

Suggestions:
${r.suggestions}
    `.trim();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Report_${r.rollNo}_Sem${r.semester}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">My Reports</h2>
          <p className="text-white/50 text-sm mt-1">
            Official academic reports issued by your teachers
          </p>
        </div>

        {myReports.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <FileText size={48} className="text-white/20 mx-auto mb-4" />
            <p className="text-white/50 font-medium">No reports available yet.</p>
            <p className="text-white/30 text-sm mt-1">Your teacher will publish reports here.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myReports.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Card hover className="p-5 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-white">Semester {r.semester} Report</p>
                      <p className="text-xs text-white/40 mt-1">{r.dept} · {r.date}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black
                      bg-${GRADE_COLOR[r.grade] || 'primary'}-500/20 border border-${GRADE_COLOR[r.grade] || 'primary'}-500/30
                      text-${GRADE_COLOR[r.grade] || 'primary'}-400`}>
                      {r.grade}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-white/50">Attendance</span>
                      <span className="font-semibold text-white">{r.attendance}%</span>
                    </div>
                    <ProgressBar value={r.attendance} showValue={false} size="sm"
                      color={r.attendance >= 85 ? 'bg-emerald-500' : 'bg-amber-500'} />
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="bg-white/5 rounded-lg p-2 text-center">
                        <p className="text-sm font-bold text-white">{r.assignmentScore}/15</p>
                        <p className="text-xs text-white/40">Assignment</p>
                      </div>
                      <div className="bg-white/5 rounded-lg p-2 text-center">
                        <p className="text-sm font-bold text-white">{r.quizScore}/50</p>
                        <p className="text-xs text-white/40">Quiz Score</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-white/50 line-clamp-2 italic">"{r.remarks}"</div>
                  <p className="text-xs text-white/40">Issued by: <span className="text-white/70 font-medium">{r.teacherName}</span></p>

                  <div className="flex gap-2 mt-auto">
                    <Button variant="secondary" size="sm" icon={<Eye size={14} />} className="flex-1" onClick={() => setViewReport(r)}>
                      View
                    </Button>
                    <Button variant="primary" size="sm" icon={<Download size={14} />} className="flex-1" onClick={() => handleDownload(r)}>
                      Download
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Full Report Modal */}
        <Modal isOpen={!!viewReport} onClose={() => setViewReport(null)} title="Academic Report" size="lg">
          {viewReport && (
            <div className="space-y-5 text-sm">
              {/* Header */}
              <div className="text-center border-b border-white/10 pb-4">
                <p className="text-lg font-black text-white">EducationEX</p>
                <p className="text-xs text-white/50">Student Academic Performance Report</p>
              </div>

              {/* Student details */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { l: 'Student Name', v: viewReport.studentName },
                  { l: 'Roll Number',  v: viewReport.rollNo },
                  { l: 'Department',   v: viewReport.dept },
                  { l: 'Semester',     v: `Semester ${viewReport.semester}` },
                  { l: 'Report Date',  v: viewReport.date },
                  { l: 'Issued By',    v: viewReport.teacherName },
                ].map(f => (
                  <div key={f.l} className="bg-white/5 rounded-xl p-3">
                    <p className="text-xs text-white/40">{f.l}</p>
                    <p className="font-semibold text-white mt-0.5">{f.v}</p>
                  </div>
                ))}
              </div>

              {/* Scores */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { l: 'Attendance',  v: `${viewReport.attendance}%`,       color: 'emerald' },
                  { l: 'Assignment',  v: `${viewReport.assignmentScore}/15`, color: 'primary' },
                  { l: 'Quiz Score',  v: `${viewReport.quizScore}/50`,       color: 'violet'  },
                ].map(s => (
                  <div key={s.l} className={`bg-${s.color}-500/10 border border-${s.color}-500/20 rounded-xl p-3 text-center`}>
                    <p className={`text-xl font-black text-${s.color}-400`}>{s.v}</p>
                    <p className="text-xs text-white/50 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>

              {/* Behaviour */}
              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-xs text-white/40 mb-2">Behaviour Rating</p>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18}
                      className={i < (viewReport.behaviour || 4) ? 'text-amber-400 fill-amber-400' : 'text-white/20'} />
                  ))}
                </div>
              </div>

              {[
                { label: 'Strengths',   value: viewReport.strengths },
                { label: 'Weaknesses',  value: viewReport.weaknesses },
                { label: 'Remarks',     value: viewReport.remarks },
                { label: 'Suggestions', value: viewReport.suggestions },
              ].map(f => (
                <div key={f.label} className="bg-white/5 rounded-xl p-4">
                  <p className="text-xs font-semibold text-white/40 mb-2">{f.label}</p>
                  <p className="text-white/80 leading-relaxed">{f.value}</p>
                </div>
              ))}

              {/* Grade */}
              <div className="flex items-center justify-between p-4 bg-primary-500/10 border border-primary-500/20 rounded-xl">
                <p className="font-semibold text-white">Overall Grade</p>
                <span className="text-3xl font-black text-primary-400">{viewReport.grade}</span>
              </div>

              <Button variant="primary" className="w-full" icon={<Download size={15} />}
                onClick={() => handleDownload(viewReport)}>
                Download Report
              </Button>
            </div>
          )}
        </Modal>
      </div>
    </MainLayout>
  );
}
