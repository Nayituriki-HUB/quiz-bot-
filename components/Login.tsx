
import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';

interface LoginProps {
  isOpen: boolean;
  onClose: () => void;
}

const Login: React.FC<LoginProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUser();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      login(email);
      onClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onClick={onClose}
      aria-labelledby="login-modal-title"
      role="dialog"
      aria-modal="true"
    >
        <main className="z-10 w-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-full max-w-md bg-slate-900 rounded-2xl border border-sky-500/50 shadow-2xl shadow-sky-500/10 p-8">
                 <header className="text-center mb-8">
                    <h2 id="login-modal-title" className="text-3xl font-bold text-sky-400">Sign Up for a Free Trial</h2>
                    <p className="text-lg text-slate-300 mt-2">You're out of free quizzes. Create an account to start your 7-day trial!</p>
                </header>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 bg-slate-800/50 border-2 border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-500/50 focus:border-sky-500 transition-all duration-300"
                            required
                        />
                    </div>
                     <div>
                        <label htmlFor="password"className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full px-4 py-3 bg-slate-800/50 border-2 border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-500/50 focus:border-sky-500 transition-all duration-300"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-sky-500 text-white font-bold px-8 py-3 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/50 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
                        disabled={!email.trim() || !password.trim()}
                    >
                        Sign Up & Start Trial
                    </button>
                </form>
            </div>
        </main>
    </div>
  );
};

export default Login;
