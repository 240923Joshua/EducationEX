import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { useData } from '../../context/DataStore';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { generateRemarks } from '../../services/aiService';
import { Sparkles, FileText, CheckCircle, Send } from 'lucide-react';

export default function ReportMakerPage() {
  const { user } = useAuth();
  const { students, addReport } = useData();
  const { notify } = useNotification();

  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [strengths, setStrengths] = useState('Analytical thinking, database design');
  const [weaknesses, setWeaknesses] = useState('Time management during exams');
  const [remarks, setRemarks] = useState('');
  const [suggestions, setSuggestions] = useState('');
  const [grade, setGrade] = useState('A');
  const [behaviour, setBehaviour] = useState(4);
  const [attendance, setAttendance] = useState(87.5);
  const [assignmentScore, setAssignmentScore] = useState(13);
  const [quizScore, setQuizScore] = useState(42);
  const [loading, setLoading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const selectedStudent = students.find(s => s.id === selectedStudentId) || students[0];

  const handleGenerate = async () => {
    setLoading(true);
    const text = await generateRemarks({
      ...(selectedStudent || {}),
      strengths,
      weaknesses,
    });
    setRemarks(text);
    setSuggestions(`Focus on ${weaknesses}. Maintain attendance above 90%. Consider joining study groups.`);
    setLoading(false);
    notify.success('AI Remarks Generated', 'Custom academic summary created.');
  };

  const handlePublish = () => {
    if (!remarks.trim()) {
      notify.error('No Remarks', 'Generate or write remarks before publishing.');
      return;
    }
    if (!selectedStudent) {
      notify.error('No Student', 'Please select a student.');
      return;
    }
    setPublishing(true);
    setTimeout(() => {
      addReport({
        studentId: selectedStudent.id,
        studentName: selectedStudent.name,
        rollNo: selectedStudent.rollNo || 'N/A',
        semester: selectedStudent.semester || 4,
        dept: selectedStudent.dept || 'Computer Science',
        attendance: Number(attendance),
        assignmentScore: Number(assignmentScore),
        quizScore: Number(quizScore),
        behaviour: Number(behaviour),
        grade,
        strengths,
        weaknesses,
        remarks,
        suggestions,
        teacherName: user?.name || 'Teacher',
        status: 'published',
      });
      setPublished(true);
      setPublishing(false);
      notify.success('Report Published', `Report for ${selectedStudent.name} is now live.`);
      // Reset after a second
      setTimeout(() => {
        setRemarks('');
        setSuggestions('');
        setPublished(false);
      }, 2500);
    }, 600);
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">AI Report Maker</h2>
          <p className="text-white/50 text-sm mt-1">
            Generate comprehensive student evaluation reports and publish them
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left panel — inputs */}
          <div className="space-y-4">
            <Card className="p-5 space-y-4">
              <h3 className="font-bold text-white text-base">Student & Parameters</h3>

              {/* Student selector */}
              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Student</label>
                <select
                  value={selectedStudentId}
                  onChange={e => setSelectedStudentId(e.target.value)}
                  className="input-field"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.rollNo || s.id})</option>
                  ))}
                </select>
              </div>

              {selectedStudent && (
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                  <Avatar name={selectedStudent.name} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-white">{selectedStudent.name}</p>
                    <p className="text-xs text-white/40">{selectedStudent.dept} · Sem {selectedStudent.semester}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-sm text-white/70">Attendance %</label>
                  <input type="number" value={attendance} onChange={e => setAttendance(e.target.value)}
                    className="input-field" min={0} max={100} step={0.5} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm text-white/70">Assignment Score /15</label>
                  <input type="number" value={assignmentScore} onChange={e => setAssignmentScore(e.target.value)}
                    className="input-field" min={0} max={15} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm text-white/70">Quiz Score /50</label>
                  <input type="number" value={quizScore} onChange={e => setQuizScore(e.target.value)}
                    className="input-field" min={0} max={50} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm text-white/70">Overall Grade</label>
                  <select value={grade} onChange={e => setGrade(e.target.value)} className="input-field">
                    <option>A+</option><option>A</option><option>B+</option>
                    <option>B</option><option>C</option><option>D</option><option>F</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Behaviour (1-5)</label>
                <div className="flex gap-2">
                  {[1,2,3,4,5].map(n => (
                    <button key={n} type="button"
                      onClick={() => setBehaviour(n)}
                      className={`w-10 h-10 rounded-xl font-bold text-sm border transition-all
                        ${n <= behaviour
                          ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                          : 'bg-white/5 border-white/10 text-white/30'}`}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <Input label="Key Strengths" value={strengths} onChange={e => setStrengths(e.target.value)} />
              <Input label="Areas for Improvement" value={weaknesses} onChange={e => setWeaknesses(e.target.value)} />

              <Button variant="primary" icon={<Sparkles size={16} />} isLoading={loading}
                onClick={handleGenerate} className="w-full">
                Generate AI Summary & Remarks
              </Button>
            </Card>
          </div>

          {/* Right panel — output */}
          <div className="space-y-4">
            <Card className="p-5 space-y-4 h-full flex flex-col">
              <h3 className="font-bold text-white text-base">Generated Report</h3>

              <div className="space-y-1.5 flex-1">
                <label className="text-sm text-white/70">Teacher's Remarks</label>
                <textarea
                  value={remarks}
                  onChange={e => setRemarks(e.target.value)}
                  rows={6}
                  placeholder="Generated evaluation text will appear here. You can also type directly..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white/80 text-sm outline-none focus:border-primary-500 transition-colors resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Suggestions</label>
                <textarea
                  value={suggestions}
                  onChange={e => setSuggestions(e.target.value)}
                  rows={3}
                  placeholder="Enter suggestions for the student..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white/80 text-sm outline-none focus:border-primary-500 transition-colors resize-none"
                />
              </div>

              <Button
                variant={published ? 'accent' : 'primary'}
                className="w-full"
                icon={published ? <CheckCircle size={16} /> : <Send size={16} />}
                isLoading={publishing}
                onClick={handlePublish}
                disabled={!remarks.trim()}
              >
                {published ? '✓ Published to Student Portal' : 'Publish Report to Student'}
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
