import React from 'react';
import { Question as QuestionType } from '../types';

interface QuestionProps {
  questionData: QuestionType;
  questionIndex: number;
  userAnswer: number | null;
  submitted: boolean;
  onSelectAnswer: (questionIndex: number, answerIndex: number) => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 ml-auto text-green-300"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 ml-auto text-red-300">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const Question: React.FC<QuestionProps> = ({ questionData, questionIndex, userAnswer, submitted, onSelectAnswer }) => {
  return (
    <div className="mb-8 p-6 bg-slate-800/50 rounded-lg border border-slate-700 transition-all duration-300 shadow-md">
      {questionData.imageUrl && (
        <div className="mb-4 rounded-lg overflow-hidden">
          <img src={questionData.imageUrl} alt="Quiz question visual" className="w-full h-auto object-cover" />
        </div>
      )}
      <h3 className="text-xl font-semibold text-white mb-5">
        {questionIndex + 1}. {questionData.questionText}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {questionData.options.map((option, index) => {
          const isSelected = userAnswer === index;
          const isCorrect = questionData.correctAnswerIndex === index;
          
          let optionClass = 'flex items-center text-left w-full p-4 rounded-lg border-2 transition-all duration-200 ';

          if (submitted) {
            optionClass += 'cursor-default ';
            if (isCorrect) {
              optionClass += 'bg-green-500/20 border-green-500 text-white ';
            } else if (isSelected && !isCorrect) {
              optionClass += 'bg-red-500/20 border-red-500 text-white ';
            } else {
              optionClass += 'bg-slate-700/50 border-slate-700 text-slate-300 ';
            }
          } else {
             optionClass += 'cursor-pointer ';
             if (isSelected) {
                optionClass += 'bg-sky-500/30 border-sky-500 text-white ring-2 ring-sky-500 ';
             } else {
                optionClass += 'bg-slate-700/50 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600 ';
             }
          }

          return (
            <button
              key={index}
              onClick={() => !submitted && onSelectAnswer(questionIndex, index)}
              disabled={submitted}
              className={optionClass}
              aria-pressed={isSelected}
            >
              <span className="flex-grow">{option}</span>
              {submitted && isCorrect && <CheckIcon />}
              {submitted && isSelected && !isCorrect && <XIcon />}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Question;
