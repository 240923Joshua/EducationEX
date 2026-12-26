import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, GraduationCap, Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useNotification } from '../../context/NotificationContext';

const DEPARTMENTS = ['Computer Science','Electronics','Mechanical','Civil','Information Technology','Electrical'];
const SEMESTERS   = [1,2,3,4,5,6,7,8];

export default function RegisterPage() {
  const [step, setStep]     = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const { notify } = useNotification();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name:'', email:'', phone:'', dob:'', dept:'', semester:'', rollNo:'', password:'', confirmPw:'' });
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const next = () => {
    if (step === 1 && (!form.name || !form.email || !form.phone)) { notify.error('Missing fields','Please fill all required fields.'); return; }
    if (step === 2 && (!form.dept || !form.semester || !form.rollNo)) { notify.error('Missing fields','Please fill all required fields.'); return; }
    if (step < 3) setStep(s => s + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPw) { notify.error('Password mismatch','Passwords do not match.'); return; }
    if (form.password.length < 6) { notify.error('Weak password','Password must be at least 6 characters.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    notify.success('Account created!','Please verify your email to continue.');
    navigate('/verify-email');
  };

  const STEPS = ['Personal Info', 'Academic Info', 'Set Password'];

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow-primary">
            <GraduationCap size={24} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Create Student Account</h1>
          <p className="text-white/50 text-sm mt-1">Join EduSphere AI to begin your learning journey</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className={`flex items-center gap-2 ${i + 1 <= step ? 'text-primary-400' : 'text-white/30'}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                  ${i + 1 < step ? 'bg-primary-600 border-primary-600 text-white' : i + 1 === step ? 'border-primary-500 text-primary-400' : 'border-white/20 text-white/30'}`}>
                  {i + 1 < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span className="text-xs font-medium hidden sm:block">{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i + 1 < step ? 'bg-primary-500' : 'bg-white/10'}`} />}
            </React.Fragment>
          ))}
        </div>

        {/* Form card */}
        <div className="glass-card p-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="space-y-4">
                <Input label="Full Name" name="name" value={form.name} onChange={set('name')} placeholder="John Doe" icon={User} required />
                <Input label="Email Address" type="email" name="email" value={form.email} onChange={set('email')} placeholder="john@student.edu" icon={Mail} required />
                <Input label="Phone Number" type="tel" name="phone" value={form.phone} onChange={set('phone')} placeholder="+91 9876543210" icon={Phone} required />
                <Input label="Date of Birth" type="date" name="dob" value={form.dob} onChange={set('dob')} />
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/70">Department <span className="text-rose-400">*</span></label>
                  <select value={form.dept} onChange={set('dept')} className="input-field">
                    <option value="">Select department</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/70">Semester <span className="text-rose-400">*</span></label>
                  <select value={form.semester} onChange={set('semester')} className="input-field">
                    <option value="">Select semester</option>
                    {SEMESTERS.map(s => <option key={s} value={s}>Semester {s}</option>)}
                  </select>
                </div>
                <Input label="Roll Number" name="rollNo" value={form.rollNo} onChange={set('rollNo')} placeholder="CS2021001" icon={GraduationCap} required />
              </motion.div>
            )}
            {step === 3 && (
              <motion.form key="step3" onSubmit={handleSubmit} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/70">Password <span className="text-rose-400">*</span></label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
                    <input type={showPw?'text':'password'} value={form.password} onChange={set('password')} placeholder="Min. 6 characters" required className="input-field pl-10 pr-10" />
                    <button type="button" onClick={()=>setShowPw(p=>!p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
                      {showPw?<EyeOff size={16}/>:<Eye size={16}/>}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-white/70">Confirm Password <span className="text-rose-400">*</span></label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
                    <input type="password" value={form.confirmPw} onChange={set('confirmPw')} placeholder="Re-enter password" required className="input-field pl-10" />
                  </div>
                </div>
                <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full mt-2">
                  Create Account
                </Button>
              </motion.form>
            )}
          </AnimatePresence>

          {step < 3 && (
            <div className="flex justify-between mt-6">
              <Button variant="secondary" onClick={() => setStep(s => s - 1)} disabled={step === 1}>Back</Button>
              <Button variant="primary" onClick={next}>Next Step →</Button>
            </div>
          )}
        </div>

        <p className="text-center text-sm text-white/40 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
