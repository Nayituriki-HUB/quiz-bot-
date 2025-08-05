
import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

interface TopicInputProps {
  onGenerate: (topic: string) => void;
  isLoading: boolean;
}

const TopicInput: React.FC<TopicInputProps> = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && !isLoading) {
      onGenerate(topic);
    }
  };

  return (
    <div className="w-full max-w-xl text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Unleash Your Knowledge</h2>
      <p className="text-lg text-slate-300 mb-8">Enter any topic below to start your AI-generated quiz.</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., 'The Roman Empire' or 'React.js Hooks'"
          className="flex-grow px-5 py-4 bg-slate-800/50 border-2 border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-sky-500/50 focus:border-sky-500 transition-all duration-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !topic.trim()}
          className="flex justify-center items-center bg-sky-500 text-white font-bold px-8 py-4 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/50 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? <LoadingSpinner /> : 'Generate Quiz'}
        </button>
      </form>
    </div>
  );
};

export default TopicInput;
