
import React from 'react';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose, onUpgrade }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      aria-labelledby="upgrade-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md text-center p-8 bg-slate-900 rounded-2xl border border-sky-500/50 shadow-2xl shadow-sky-500/10 transform transition-all"
          onClick={(e) => e.stopPropagation()}
      >
        <h2 id="upgrade-modal-title" className="text-3xl font-bold text-sky-400 mb-3">Upgrade to Pro</h2>
        <p className="text-lg text-slate-300 mb-6">Your 7-day free trial has ended. Unlock unlimited quizzes with a one-time payment.</p>
        
        <div className="bg-slate-800/50 rounded-lg p-6 my-6 border border-slate-700">
            <p className="text-5xl font-bold text-white">$100</p>
            <p className="text-slate-400">One-Time Payment</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={onClose}
            className="w-full bg-slate-700 text-white font-bold px-6 py-3 rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transition-all duration-300"
            aria-label="Close upgrade modal"
          >
            Not Now
          </button>
          <button
            onClick={onUpgrade}
            className="w-full bg-sky-500 text-white font-bold px-6 py-3 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/50 transition-all duration-300"
          >
            Submit and Go Pro
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpgradeModal;
