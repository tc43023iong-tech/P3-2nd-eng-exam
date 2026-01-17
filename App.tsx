
import React, { useState } from 'react';
import { quizData } from './data/questions';
import QuizEngine from './components/QuizEngine';
import { Section } from './types';

export const CHARACTERS = {
  pikachu: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
  charmander: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
  squirtle: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
  bulbasaur: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
  mew: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/151.png',
  eevee: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png',
  jigglypuff: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png',
  snorlax: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png',
  togepi: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/175.png',
  psyduck: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/54.png',
};

const CHAR_ARRAY = Object.values(CHARACTERS);

const App: React.FC = () => {
  const [view, setView] = useState<'HOME' | 'QUIZ' | 'SCORE'>('HOME');
  const [activeSection, setActiveSection] = useState<Section | null>(null);
  const [lastScore, setLastScore] = useState(0);

  const start = (s: Section) => {
    setActiveSection(s);
    setView('QUIZ');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'QUIZ' && activeSection) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-200 to-white p-4 md:p-10 relative overflow-hidden pb-40">
        {/* Decorative Background Characters */}
        <img src={CHARACTERS.mew} className="fixed top-10 left-10 w-48 opacity-20 pointer-events-none animate-float" alt="" />
        <img src={CHARACTERS.togepi} className="fixed top-40 right-10 w-32 opacity-20 pointer-events-none animate-float-delayed" alt="" />
        <img src={CHARACTERS.psyduck} className="fixed bottom-20 left-20 w-40 opacity-20 pointer-events-none animate-float-slow" alt="" />
        
        <QuizEngine 
          section={activeSection} 
          onComplete={(s) => { setLastScore(s); setView('SCORE'); }} 
          onExit={() => setView('HOME')} 
        />
      </div>
    );
  }

  if (view === 'SCORE' && activeSection) {
    const isPerfect = lastScore === activeSection.questions.length;
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Confetti-like characters */}
        <img src={CHARACTERS.pikachu} className="absolute top-10 left-10 w-32 animate-bounce" alt="" />
        <img src={CHARACTERS.eevee} className="absolute bottom-10 right-10 w-32 animate-bounce" alt="" />
        
        <div className="bg-white/90 backdrop-blur-lg rounded-[4rem] p-12 text-center shadow-2xl max-w-lg w-full border-8 border-white relative z-10">
          <img 
            src={isPerfect ? CHARACTERS.pikachu : CHARACTERS.snorlax} 
            className="w-56 mx-auto -mt-32 drop-shadow-2xl animate-float" 
            alt="Celebration" 
          />
          <h2 className="text-6xl font-black text-indigo-600 mt-6 mb-2 italic drop-shadow-sm">
            {isPerfect ? 'LEGENDARY!' : 'AMAZING!'}
          </h2>
          <p className="text-pink-500 font-black mb-8 uppercase tracking-widest text-xl">Mission {activeSection.id} Accomplished</p>
          
          <div className="bg-gradient-to-r from-indigo-50 to-pink-50 py-10 rounded-[3rem] border-4 border-white mb-8 shadow-inner">
            <div className="text-9xl font-black text-indigo-700 drop-shadow-[0_5px_0_rgba(255,255,255,1)]">
              {lastScore}<span className="text-4xl text-indigo-300">/{activeSection.questions.length}</span>
            </div>
            <p className="text-indigo-400 font-black uppercase mt-4 text-xl tracking-tighter">Star Points Earned</p>
          </div>

          <button 
            onClick={() => setView('HOME')}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-6 rounded-3xl font-black text-3xl shadow-xl transition-all active:scale-95 border-b-8 border-indigo-900"
          >
            PLAY AGAIN! 🚀
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf2f8] p-6 md:p-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none grid grid-cols-4 gap-20 p-20">
        {CHAR_ARRAY.map((src, i) => (
          <img key={i} src={src} className="w-full animate-float" style={{ animationDelay: `${i * 0.5}s` }} alt="" />
        ))}
      </div>

      <header className="max-w-6xl mx-auto text-center mb-24 relative z-10">
        <div className="relative inline-block group">
          <img src={CHARACTERS.pikachu} className="absolute -top-24 -left-20 w-40 animate-float drop-shadow-lg" alt="" />
          <img src={CHARACTERS.jigglypuff} className="absolute -top-20 -right-20 w-32 animate-float-delayed drop-shadow-lg" alt="" />
          
          <div className="bg-white p-4 rounded-[3rem] shadow-2xl border-b-8 border-pink-200">
            <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-indigo-500 to-sky-500 italic tracking-tighter py-2">
              ENGLISH HERO
            </h1>
          </div>
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-blue-900 px-10 py-3 rounded-full font-black text-2xl shadow-xl border-4 border-white whitespace-nowrap">
            P.3 EXAM QUEST
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
        {quizData.map((section, i) => (
          <div 
            key={section.id} 
            onClick={() => start(section)}
            className="group relative bg-white rounded-[4rem] p-10 pt-16 shadow-2xl cursor-pointer transition-all hover:-translate-y-4 active:scale-95 border-b-[16px] border-pink-100 hover:border-yellow-300 flex flex-col items-center overflow-visible"
          >
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-pink-500 to-indigo-600 text-white flex items-center justify-center font-black text-4xl rounded-[2rem] shadow-2xl border-4 border-white transform -rotate-6 group-hover:rotate-6 transition-transform">
              {section.id}
            </div>
            
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-pink-100 rounded-full scale-150 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity" />
              <img 
                src={CHAR_ARRAY[i % CHAR_ARRAY.length]} 
                className="w-36 h-36 relative z-10 drop-shadow-2xl group-hover:scale-125 transition-transform duration-500" 
                alt="Level Icon" 
              />
            </div>

            <h3 className="text-3xl font-black text-gray-800 text-center leading-none mb-6">
              {section.title.split('(')[0].toUpperCase()}
            </h3>
            
            <div className="mt-auto w-full bg-gradient-to-r from-pink-50 to-indigo-50 group-hover:from-indigo-500 group-hover:to-pink-500 text-indigo-600 group-hover:text-white text-center py-5 rounded-[2.5rem] font-black text-2xl transition-all shadow-md">
              START LEVEL
            </div>
          </div>
        ))}
      </main>

      <footer className="text-center text-pink-300 font-black mt-32 mb-16 tracking-[0.5em] text-2xl uppercase">
        💖 Study Hard & Be a Hero 💖
      </footer>
    </div>
  );
};

export default App;
