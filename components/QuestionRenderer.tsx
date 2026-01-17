
import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { CHARACTERS } from '../App';

interface Props {
  question: Question;
  onAnswer: (answer: string | string[]) => void;
  disabled: boolean;
  result?: { isCorrect: boolean; checked: boolean; userAnswer: string | string[] };
}

const QuestionRenderer: React.FC<Props> = ({ question, onAnswer, disabled, result }) => {
  const [multiVal, setMultiVal] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [textInput, setTextInput] = useState('');

  useEffect(() => {
    if (Array.isArray(question.answer)) {
      setMultiVal(Array(question.answer.length).fill(''));
    }
  }, [question]);

  const handleInputCheck = () => {
    if (Array.isArray(question.answer)) {
      if (multiVal.every(v => v.trim() !== '')) onAnswer(multiVal);
    } else {
      if (textInput.trim() !== '') onAnswer(textInput);
    }
  };

  const getQuestionDecoration = () => {
    const decors = [CHARACTERS.bulbasaur, CHARACTERS.squirtle, CHARACTERS.charmander, CHARACTERS.eevee];
    const index = parseInt(question.id.replace(/\D/g, '') || '0') % decors.length;
    return decors[index];
  };

  if (question.type === 'MULTIPLE_CHOICE') {
    return (
      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <img src={getQuestionDecoration()} className="w-14 h-14 mt-1 opacity-80" alt="" />
          <h3 className="text-3xl font-black text-gray-800 leading-[1.2] pt-2">{question.text}</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {question.options?.map(opt => {
            const isSelected = result?.userAnswer === opt;
            const isCorrect = question.answer === opt;
            
            let btnStyle = "bg-white border-indigo-100 text-indigo-700 hover:bg-indigo-500 hover:text-white hover:border-indigo-600 hover:-translate-y-1 shadow-md";
            if (disabled) {
              if (isSelected && result?.isCorrect) btnStyle = "bg-green-500 text-white border-green-600 shadow-inner scale-95";
              else if (isSelected && !result?.isCorrect) btnStyle = "bg-red-500 text-white border-red-600 shadow-inner scale-95";
              else if (isCorrect) btnStyle = "bg-green-100 border-green-300 text-green-700 opacity-80";
              else btnStyle = "bg-gray-50 border-gray-100 text-gray-300 opacity-40";
            }

            return (
              <button
                key={opt}
                disabled={disabled}
                onClick={() => onAnswer(opt)}
                className={`px-8 py-6 rounded-[2.5rem] border-4 font-black text-2xl transition-all text-left active:scale-[0.98] ${btnStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (question.type === 'FILL_BLANK' || question.type === 'TRANSLATE') {
    const isMulti = Array.isArray(question.answer);
    const parts = question.text.split(/______/);

    return (
      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <img src={getQuestionDecoration()} className="w-14 h-14 mt-1 opacity-80" alt="" />
          <h3 className="text-3xl font-black text-gray-800 leading-relaxed pt-2">
            {isMulti ? (
              parts.map((p, i) => (
                <React.Fragment key={i}>
                  {p}
                  {i < (question.answer as string[]).length && (
                    <input 
                      className={`mx-3 border-b-8 border-indigo-400 focus:outline-none w-40 text-center text-indigo-600 font-black bg-indigo-50/30 rounded-t-[1.5rem] py-2 transition-all ${disabled ? 'bg-transparent border-gray-200' : 'focus:border-pink-400 focus:bg-pink-50/30'}`}
                      disabled={disabled}
                      placeholder="???"
                      value={disabled ? (result?.userAnswer as string[])[i] : multiVal[i]}
                      onChange={(e) => {
                        const next = [...multiVal];
                        next[i] = e.target.value;
                        setMultiVal(next);
                      }}
                    />
                  )}
                </React.Fragment>
              ))
            ) : (
              question.text
            )}
          </h3>
        </div>
        {!isMulti && (
          <textarea 
            className={`w-full p-8 border-4 border-indigo-100 rounded-[3rem] focus:border-indigo-400 outline-none font-black text-2xl text-indigo-600 transition-all shadow-inner ${disabled ? 'bg-gray-50 border-gray-200 opacity-60' : 'bg-white'}`}
            placeholder="Type your hero answer..."
            disabled={disabled}
            value={disabled ? result?.userAnswer as string : textInput}
            onChange={(e) => setTextInput(e.target.value)}
          />
        )}
        {!disabled && (
          <button 
            onClick={handleInputCheck}
            className="w-full sm:w-auto bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-blue-900 px-12 py-5 rounded-[2rem] font-black text-2xl shadow-xl border-b-8 border-orange-700 transition-all active:scale-95 flex items-center justify-center space-x-3"
          >
            <span>CHECK NOW!</span>
            <img src={CHARACTERS.togepi} className="w-10 h-10" alt="" />
          </button>
        )}
      </div>
    );
  }

  if (question.type === 'REARRANGE') {
    return (
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <img src={getQuestionDecoration()} className="w-14 h-14 opacity-80" alt="" />
          <h3 className="text-3xl font-black text-gray-800 uppercase italic tracking-tight">Rearrange the Words!</h3>
        </div>
        <div className={`min-h-[140px] p-8 rounded-[3.5rem] border-4 border-dashed flex flex-wrap gap-4 items-center justify-center transition-all ${
          disabled ? (result?.isCorrect ? 'bg-green-100/50 border-green-300' : 'bg-red-100/50 border-red-300') : 'bg-indigo-50/50 border-indigo-200'
        }`}>
          {(disabled ? (result?.userAnswer as string).split(' ') : selectedWords).map((w, i) => (
            <span 
              key={i} 
              className={`px-6 py-3 rounded-2xl shadow-lg font-black text-2xl transition-all border-2 border-white ${
                disabled ? 'bg-white' : 'bg-white text-indigo-600 cursor-pointer hover:bg-pink-50 hover:text-pink-500 hover:scale-105'
              }`}
              onClick={() => !disabled && setSelectedWords(selectedWords.filter((_, idx) => idx !== i))}
            >
              {w}
            </span>
          ))}
        </div>
        {!disabled && (
          <div className="flex flex-wrap gap-4 justify-center">
            {question.words?.map((w, i) => {
              const usedCount = selectedWords.filter(x => x === w).length;
              const totalCount = question.words?.filter(x => x === w).length || 0;
              const used = usedCount >= totalCount;
              return (
                <button 
                  key={i} 
                  disabled={used}
                  onClick={() => setSelectedWords([...selectedWords, w])}
                  className={`px-8 py-4 rounded-2xl font-black text-xl shadow-xl transition-all border-b-8 ${
                    used ? 'opacity-20 bg-gray-200 border-gray-300' : 'bg-white text-gray-700 hover:bg-yellow-300 hover:border-yellow-500 border-gray-100'
                  }`}
                >
                  {w}
                </button>
              );
            })}
          </div>
        )}
        {!disabled && (
          <div className="flex gap-6">
            <button onClick={() => setSelectedWords([])} className="px-10 py-5 bg-gray-100 rounded-[2rem] font-black text-xl text-gray-400 hover:bg-gray-200 transition-colors">RESET</button>
            <button 
              onClick={() => onAnswer(selectedWords.join(' '))}
              disabled={selectedWords.length === 0}
              className="flex-1 bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white px-10 py-5 rounded-[2rem] font-black text-2xl shadow-xl border-b-8 border-emerald-700 transition-all active:scale-95"
            >
              READY!
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default QuestionRenderer;
