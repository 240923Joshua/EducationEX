import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useNotification } from '../../context/NotificationContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent]   = useState(false);
  const [loading, setLoading] = useState(false);
  const { notify } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    notify.success('Reset link sent!', 'Check your email inbox.');
  };

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-md">
        <Link to="/login" className="flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Login
        </Link>

        <div className="glass-card p-8 text-center space-y-6">
          {!sent ? (
            <>
              <div className="w-14 h-14 bg-primary-500/20 border border-primary-500/30 rounded-2xl flex items-center justify-center mx-auto">
                <Mail size={28} className="text-primary-400" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Forgot Password?</h1>
                <p className="text-white/50 text-sm mt-2">Enter your email and we'll send you a reset link.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <Input label="Email Address" type="email" name="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.edu" icon={Mail} required />
                <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full">
                  Send Reset Link
                </Button>
              </form>
            </>
          ) : (
            <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} className="space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle size={32} className="text-emerald-400" />
              </div>
              <h2 className="text-xl font-bold text-white">Email Sent!</h2>
              <p className="text-white/50 text-sm">We sent a password reset link to <span className="text-white font-medium">{email}</span>. Check your inbox and follow the instructions.</p>
              <p className="text-xs text-white/30">Didn't receive it?{' '}
                <button onClick={() => setSent(false)} className="text-primary-400 hover:text-primary-300">Try again</button>
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
