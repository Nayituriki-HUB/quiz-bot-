
import React from 'react';
import { useUser } from '../contexts/UserContext';

const GUEST_QUIZ_LIMIT = 3;

interface HeaderProps {
    onUpgradeClick: () => void;
    onLoginClick: () => void;
    guestQuizCount: number;
}

const Header: React.FC<HeaderProps> = ({ onUpgradeClick, onLoginClick, guestQuizCount }) => {
  const { user, logout, isTrialActive } = useUser();

  const getTrialDaysLeft = () => {
    if (!user || !user.trialEndDate) return 0;
    const endDate = new Date(user.trialEndDate);
    const now = new Date();
    const diffTime = endDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const trialDaysLeft = getTrialDaysLeft();
  const quizzesLeft = GUEST_QUIZ_LIMIT - guestQuizCount;

  return (
    <header className="z-20 w-full max-w-5xl mb-8 flex items-center justify-between flex-wrap gap-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-white flex items-center justify-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-400"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="m10.4 12.6-1.8 1.8"></path><path d="m13.4 15.6-1.8-1.8"></path><path d="m10.4 15.6 1.8-1.8"></path><path d="m13.4 12.6 1.8 1.8"></path></svg>
        QuizBot
      </h1>
      {user && user.isLoggedIn ? (
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-white truncate">{user.email}</p>
            {user.isPro ? (
              <span className="text-xs font-bold bg-green-500/20 text-green-300 border border-green-500/30 px-2 py-0.5 rounded-full">PRO</span>
            ) : isTrialActive() ? (
              <span className="text-xs text-sky-300">{trialDaysLeft} {trialDaysLeft === 1 ? 'day' : 'days'} of trial left</span>
            ) : (
               <span className="text-xs text-red-400">Trial Expired</span>
            )}
          </div>
          {!user.isPro && (
               <button
                onClick={onUpgradeClick}
                className="bg-sky-500 text-white font-bold px-4 py-2 text-sm rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/50 transition-all duration-300"
              >
                Go Pro
              </button>
          )}
          <button
            onClick={logout}
            className="bg-slate-700 text-white font-bold px-4 py-2 text-sm rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transition-all"
            aria-label="Logout"
          >
            Logout
          </button>
        </div>
      ) : (
         <div className="flex items-center gap-4">
            <p className="text-sm text-slate-300">
                <span className="font-bold text-white">{quizzesLeft > 0 ? quizzesLeft : 0}</span> free {quizzesLeft === 1 ? 'quiz' : 'quizzes'} remaining
            </p>
            <button
                onClick={onLoginClick}
                className="bg-sky-500 text-white font-bold px-4 py-2 text-sm rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/50 transition-all duration-300"
            >
                Login / Sign Up
            </button>
         </div>
      )}
    </header>
  );
};

export default Header;
