
import React from 'react';
import { Quiz as QuizType } from '../types';

interface ResultsProps {
  quizData: QuizType;
  userAnswers: (number | null)[];
  onTryAgain: () => void;
}

const Results: React.FC<ResultsProps> = ({ quizData, userAnswers, onTryAgain }) => {
  const score = quizData.questions.reduce((acc, question, index) => {
    return userAnswers[index] === question.correctAnswerIndex ? acc + 1 : acc;
  }, 0);
  const totalQuestions = quizData.questions.length;
  const scorePercentage = Math.round((score / totalQuestions) * 100);

  const getResultMessage = () => {
    if (scorePercentage === 100) return "Perfect Score! You're a genius!";
    if (scorePercentage >= 80) return "Excellent work! You really know your stuff.";
    if (scorePercentage >= 50) return "Good effort! A little more study and you'll be an expert.";
    return "Nice try! Keep learning and try again.";
  };

  return (
    <div className="w-full max-w-3xl text-center p-8 bg-slate-900/50 rounded-xl border border-slate-800 shadow-lg">
      <h2 className="text-3xl font-bold text-white mb-4">Quiz Complete!</h2>
      <p className="text-lg text-slate-300 mb-6">{getResultMessage()}</p>
      <div className="mb-8">
        <p className="text-6xl font-bold text-sky-400">{scorePercentage}%</p>
        <p className="text-xl text-slate-200 mt-2">You answered {score} out of {totalQuestions} questions correctly.</p>
      </div>
      <button
        onClick={onTryAgain}
        className="bg-sky-500 text-white font-bold px-8 py-4 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/50 transition-all duration-300"
      >
        Create Another Quiz
      </button>
    </div>
  );
};

export default Results;
