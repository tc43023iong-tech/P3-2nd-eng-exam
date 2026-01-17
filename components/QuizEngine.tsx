
import React, { useState } from 'react';
import { Section } from '../types';
import QuestionRenderer from './QuestionRenderer';
import { CHARACTERS } from '../App';

interface QuizEngineProps {
  section: Section;
  onComplete: (score: number) => void;
  onExit: () => void;
}

interface QuestionResult {
  isCorrect: boolean;
  checked: boolean;
  userAnswer: string | string[];
}

const QuizEngine: React.FC<QuizEngineProps> = ({ section, onComplete, onExit }) => {
  const [results, setResults] = useState<Record<string, QuestionResult>>({});

  const handleAutoCheck = (questionId: string, answer: string | string[]) => {
    const q = section.questions.find(item => item.id === questionId);
    if (!q) return;

    const isCorrect = Array.isArray(q.answer)
      ? JSON.stringify((answer as string[]).map(a => a.toLowerCase().trim())) === JSON.stringify(q.answer.map(a => a.toLowerCase().trim()))
      : typeof q.answer === 'string' && (answer as string).toLowerCase().trim() === q.answer.toLowerCase().trim();

    setResults(prev => ({
      ...prev,
      [questionId]: {
        isCorrect,
        checked: true,
        userAnswer: answer
      }
    }));
  };

  const calculateScore = () => {
    return Object.values(results).filter((r: QuestionResult) => r.isCorrect).length;
  };

  const total = section.questions.length;
  const answeredCount = Object.keys(results).length;
  const progressPercent = (answeredCount / total) * 100;
  const allAnswered = answeredCount === total;

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-10 bg-white/95 backdrop-blur-xl rounded-[4rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-8 border-white relative">
      
      {/* Header with Game UI feel */}
      <div className="sticky top-0 z-30 mb-12 -mx-4 md:-mx-10 bg-gradient-to-b from-white via-white to-white/0 pb-6 pt-2">
        <div className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 p-8 rounded-b-[4rem] text-white shadow-2xl relative overflow-hidden">
           <img src={CHARACTERS.eevee} className="absolute -right-4 -bottom-4 w-32 opacity-30 animate-float" alt="" />
           <div className="flex justify-between items-end relative z-10">
            <div>
              <h2 className="text-4xl font-black mb-1 drop-shadow-md">{section.title}</h2>
              <p className="text-lg opacity-80 font-bold uppercase tracking-widest">{section.description}</p>
            </div>
            <div className="text-right">
              <button 
                onClick={onExit}
                className="bg-white/20 hover:bg-white/40 px-6 py-2 rounded-2xl font-black transition-all active:scale-90 mb-4 border-2 border-white/50"
              >
                QUIT MISSION
              </button>
              <div className="bg-yellow-400 text-blue-900 px-6 py-2 rounded-2xl font-black text-2xl shadow-lg border-2 border-white flex items-center">
                ⭐ <span className="ml-2">{calculateScore()} / {total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar with Running Pikachu */}
        <div className="mt-8 px-10 relative">
          <div className="h-6 w-full bg-indigo-50 rounded-full border-4 border-white shadow-inner overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <img 
            src={CHARACTERS.pikachu} 
            className="absolute -top-10 w-16 transition-all duration-500 ease-out drop-shadow-md"
            style={{ left: `calc(${progressPercent}% - 30px)` }}
            alt=""
          />
        </div>
      </div>

      <div className="space-y-16 pb-40">
        {section.questions.map((q, idx) => (
          <div key={q.id}>
            <div 
              className={`relative p-10 rounded-[3.5rem] transition-all border-4 ${
                results[q.id]?.checked 
                  ? (results[q.id].isCorrect ? 'bg-green-50/50 border-green-200 shadow-[0_10px_0_rgba(34,197,94,0.1)]' : 'bg-red-50/50 border-red-200 shadow-[0_10px_0_rgba(239,68,68,0.1)]')
                  : 'bg-white border-indigo-50 shadow-[0_10px_0_rgba(99,102,241,0.05)]'
              }`}
            >
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-2xl flex items-center justify-center font-black text-blue-900 border-4 border-white shadow-xl z-10 rotate-[-10deg]">
                {idx + 1}
              </div>
              
              <QuestionRenderer 
                question={q} 
                onAnswer={(ans) => handleAutoCheck(q.id, ans)} 
                disabled={results[q.id]?.checked}
                result={results[q.id]}
              />

              {results[q.id]?.checked && (
                <div className="mt-8 p-6 rounded-3xl bg-white border-2 border-dashed border-gray-100 flex items-center space-x-4 animate-bounce">
                  <img src={results[q.id].isCorrect ? CHARACTERS.pikachu : CHARACTERS.psyduck} className="w-16 h-16" alt="" />
                  <div>
                    {results[q.id].isCorrect ? (
                      <p className="text-green-600 font-black text-2xl uppercase italic">✨ Perfect Hit! ✨</p>
                    ) : (
                      <div className="text-red-500 font-bold text-lg">
                        <p className="uppercase tracking-tight opacity-60">Nice try! Correct answer:</p>
                        <span className="text-2xl font-black text-red-600">
                          {Array.isArray(q.answer) ? q.answer.join(' / ') : q.answer}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {/* Cute divider every 3 questions */}
            {(idx + 1) % 3 === 0 && idx !== section.questions.length - 1 && (
               <div className="flex justify-center py-4">
                 <img src={CHARACTERS.togepi} className="w-16 animate-float opacity-40" alt="" />
               </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer Submit Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-lg px-6 z-40">
        <div className="bg-white/80 backdrop-blur-md p-4 rounded-[3rem] shadow-2xl border-4 border-white">
          <button 
            onClick={() => onComplete(calculateScore())}
            disabled={!allAnswered}
            className={`w-full py-6 rounded-[2.5rem] font-black text-3xl shadow-xl transition-all active:scale-95 border-b-[12px] flex items-center justify-center space-x-4 ${
              allAnswered 
              ? 'bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white border-emerald-700' 
              : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
            }`}
          >
            <span>{allAnswered ? 'CLAIM YOUR TROPHY! 🏆' : `${total - answeredCount} MISSIONS LEFT`}</span>
            {allAnswered && <img src={CHARACTERS.mew} className="w-12 h-12" alt="" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizEngine;
