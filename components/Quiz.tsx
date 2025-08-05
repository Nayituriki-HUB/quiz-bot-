
import React from 'react';
import { Quiz as QuizType } from '../types';
import Question from './Question';

interface QuizProps {
  quizData: QuizType;
  userAnswers: (number | null)[];
  submitted: boolean;
  onSelectAnswer: (questionIndex: number, answerIndex: number) => void;
  onSubmit: () => void;
}

const Quiz: React.FC<QuizProps> = ({ quizData, userAnswers, submitted, onSelectAnswer, onSubmit }) => {
  const allAnswered = userAnswers.every(answer => answer !== null);

  return (
    <div className="w-full max-w-3xl">
      {quizData.questions.map((question, index) => (
        <Question
          key={index}
          questionData={question}
          questionIndex={index}
          userAnswer={userAnswers[index]}
          submitted={submitted}
          onSelectAnswer={onSelectAnswer}
        />
      ))}
      {!submitted && (
        <div className="mt-8 text-center">
          <button
            onClick={onSubmit}
            disabled={!allAnswered}
            className="bg-green-500 text-white font-bold px-12 py-4 rounded-lg hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-500/50 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 text-lg"
          >
            Check Score
          </button>
          {!allAnswered && <p className="text-slate-400 mt-3">Please answer all questions to see your score.</p>}
        </div>
      )}
    </div>
  );
};

export default Quiz;
