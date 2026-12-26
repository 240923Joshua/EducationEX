import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, CheckCircle, RefreshCw } from 'lucide-react';
import Button from '../../components/ui/Button';
import { useNotification } from '../../context/NotificationContext';

export default function EmailVerificationPage() {
  const [code, setCode] = useState(['','','','','','']);
  const [verified, setVerified] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const refs = useRef([]);
  const { notify } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown(c => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...code]; next[i] = val;
    setCode(next);
    if (val && i < 5) refs.current[i+1]?.focus();
    if (!val && i > 0) refs.current[i-1]?.focus();
  };

  const handleVerify = async () => {
    const entered = code.join('');
    if (entered.length < 6) { notify.error('Incomplete code','Please enter all 6 digits.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    // Demo: any 6-digit code works
    setVerified(true);
    notify.success('Email verified!','You can now log in.');
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    setCooldown(60);
    notify.info('Code resent','A new verification code has been sent.');
  };

  if (verified) return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
      <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} className="glass-card p-10 text-center max-w-sm w-full space-y-5">
        <motion.div animate={{ scale:[1,1.1,1] }} transition={{ duration:0.5 }}
          className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle size={40} className="text-emerald-400" />
        </motion.div>
        <h2 className="text-2xl font-bold text-white">Email Verified!</h2>
        <p className="text-white/50 text-sm">Your account has been successfully verified. You can now sign in.</p>
        <Button variant="primary" size="lg" className="w-full" onClick={() => navigate('/login')}>Continue to Login</Button>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-mesh flex items-center justify-center p-6">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="w-full max-w-md">
        <div className="glass-card p-8 text-center space-y-6">
          <div className="w-14 h-14 bg-primary-500/20 border border-primary-500/30 rounded-2xl flex items-center justify-center mx-auto">
            <Mail size={28} className="text-primary-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Verify Your Email</h1>
            <p className="text-white/50 text-sm mt-2">Enter the 6-digit code sent to your email address</p>
          </div>

          {/* OTP inputs */}
          <div className="flex justify-center gap-3">
            {code.map((digit, i) => (
              <input
                key={i}
                ref={el => refs.current[i] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(i, e.target.value)}
                className="w-12 h-12 text-center text-xl font-bold bg-white/5 border-2 border-white/10 focus:border-primary-500 rounded-xl text-white outline-none transition-colors"
              />
            ))}
          </div>

          <Button variant="primary" size="lg" isLoading={loading} onClick={handleVerify} className="w-full">
            Verify Email
          </Button>

          <button
            onClick={handleResend}
            disabled={cooldown > 0}
            className={`flex items-center justify-center gap-2 text-sm mx-auto transition-colors ${cooldown > 0 ? 'text-white/30 cursor-not-allowed' : 'text-primary-400 hover:text-primary-300'}`}
          >
            <RefreshCw size={14} />
            {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend Code'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
