import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useData } from '../../context/DataStore';
import { useNotification } from '../../context/NotificationContext';
import { generateQuizQuestions } from '../../services/aiService';
import { Sparkles, Plus, Trash2, CheckCircle, BookOpen } from 'lucide-react';

export default function QuizBuilderPage() {
  const { addQuiz } = useData();
  const { notify } = useNotification();

  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('');
  const [duration, setDuration] = useState(15);
  const [loading, setLoading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [published, setPublished] = useState(false);

  const handleAIGenerate = async () => {
    if (!topic) {
      notify.error('Missing Topic', 'Enter a topic to generate questions.');
      return;
    }
    setLoading(true);
    try {
      const q = await generateQuizQuestions(topic, 3);
      setQuestions(prev => [...prev, ...q]);
      notify.success('Generated!', `Added ${q.length} AI-generated questions.`);
    } catch {
      notify.error('AI Error', 'Failed to generate questions. Please try again.');
    }
    setLoading(false);
  };

  const addManualQuestion = () => {
    setQuestions(prev => [...prev, {
      id: Date.now(),
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0,
      explanation: '',
      difficulty: 'medium',
    }]);
  };

  const updateQuestion = (idx, field, value) => {
    setQuestions(prev => prev.map((q, i) => i === idx ? { ...q, [field]: value } : q));
  };

  const updateOption = (qIdx, oIdx, value) => {
    setQuestions(prev => prev.map((q, i) => {
      if (i !== qIdx) return q;
      const opts = [...q.options];
      opts[oIdx] = value;
      return { ...q, options: opts };
    }));
  };

  const removeQuestion = (idx) => {
    setQuestions(prev => prev.filter((_, i) => i !== idx));
  };

  const handlePublish = () => {
    if (questions.length === 0) {
      notify.error('No Questions', 'Add at least one question before publishing.');
      return;
    }
    if (!topic) {
      notify.error('Missing Topic', 'Enter a quiz title/topic.');
      return;
    }
    setPublishing(true);
    setTimeout(() => {
      addQuiz({
        title: `${topic} Quiz`,
        subject: subject || topic,
        duration: Number(duration) || 15,
        totalMarks: questions.length * 10,
        difficulty: 'medium',
        questions: questions.map((q, i) => ({ ...q, id: i + 1 })),
      });
      notify.success('Quiz Published!', `"${topic} Quiz" is now live for students.`);
      setPublished(true);
      setPublishing(false);
      // Reset
      setTimeout(() => {
        setQuestions([]);
        setTopic('');
        setSubject('');
        setPublished(false);
      }, 2000);
    }, 500);
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">Quiz Builder</h2>
          <p className="text-white/50 text-sm mt-1">Create quizzes manually or with AI assistance</p>
        </div>

        {/* Config */}
        <Card className="p-5 space-y-4">
          <h3 className="font-bold text-white text-base">Quiz Details</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="Quiz Title / Topic" placeholder="e.g. Data Structures" value={topic} onChange={e => setTopic(e.target.value)} />
            <Input label="Subject" placeholder="e.g. Computer Science" value={subject} onChange={e => setSubject(e.target.value)} />
            <Input label="Duration (mins)" type="number" value={duration} onChange={e => setDuration(e.target.value)} />
          </div>

          <div className="flex gap-3">
            <Button variant="primary" icon={<Sparkles size={16} />} isLoading={loading} onClick={handleAIGenerate} className="flex-1">
              Generate with AI
            </Button>
            <Button variant="secondary" icon={<Plus size={16} />} onClick={addManualQuestion} className="flex-1">
              Add Manually
            </Button>
          </div>
        </Card>

        {/* Questions */}
        {questions.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-bold text-white text-base">
              Questions ({questions.length})
            </h3>
            {questions.map((q, idx) => (
              <Card key={q.id || idx} className="p-5 space-y-3">
                <div className="flex gap-3 items-start">
                  <span className="text-white/30 font-bold text-sm shrink-0 mt-2.5">Q{idx + 1}</span>
                  <div className="flex-1 space-y-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter question..."
                        value={q.question}
                        onChange={e => updateQuestion(idx, 'question', e.target.value)}
                        className="input-field flex-1"
                      />
                      <select
                        value={q.difficulty}
                        onChange={e => updateQuestion(idx, 'difficulty', e.target.value)}
                        className="input-field w-32"
                      >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {(q.options || ['', '', '', '']).map((opt, oi) => (
                        <div key={oi} className={`flex items-center gap-2 p-2 rounded-xl border transition-colors
                          ${oi === q.correctAnswer ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-white/10 bg-white/5'}`}>
                          <button
                            type="button"
                            onClick={() => updateQuestion(idx, 'correctAnswer', oi)}
                            className={`w-5 h-5 rounded-full border-2 shrink-0 transition-colors
                              ${oi === q.correctAnswer ? 'border-emerald-400 bg-emerald-400' : 'border-white/30'}`}
                          />
                          <input
                            type="text"
                            placeholder={`Option ${oi + 1}`}
                            value={opt}
                            onChange={e => updateOption(idx, oi, e.target.value)}
                            className="bg-transparent text-sm text-white placeholder-white/30 outline-none flex-1"
                          />
                        </div>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Explanation (optional)..."
                      value={q.explanation || ''}
                      onChange={e => updateQuestion(idx, 'explanation', e.target.value)}
                      className="input-field text-xs"
                    />
                  </div>
                  <button onClick={() => removeQuestion(idx)} className="text-rose-400 hover:text-rose-300 mt-2.5 shrink-0">
                    <Trash2 size={16} />
                  </button>
                </div>
              </Card>
            ))}
            <Button
              variant="accent"
              className="w-full"
              isLoading={publishing}
              icon={published ? <CheckCircle size={16} /> : <BookOpen size={16} />}
              onClick={handlePublish}
            >
              {published ? 'Published!' : 'Publish Quiz'}
            </Button>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
