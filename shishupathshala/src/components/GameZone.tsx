
import React, { useState, useEffect } from 'react';
import { Gamepad2, Star, CheckCircle, RefreshCcw, Trophy, Brain, HelpCircle, Shapes, Triangle, Zap, Headphones } from 'lucide-react';
import { playSound, speak } from '../services/audioService';

const GameZone: React.FC = () => {
  const [activeGame, setActiveGame] = useState<'menu' | 'puzzle' | 'match' | 'color' | 'memory' | 'oddone' | 'shapeHunt' | 'corners' | 'mathNinja' | 'audioQuiz'>('menu');
  const [score, setScore] = useState(0);

  const renderMenu = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-4">
       <button 
         onClick={() => { playSound('pop'); setActiveGame('puzzle'); }}
         className="bg-orange-400 text-white p-6 rounded-[2.5rem] border-b-8 border-orange-600 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">শব্দ পাজল 🧩</h3>
            <p className="text-orange-100 font-bold text-sm">খালি ঘর পূরণ করো</p>
          </div>
          <span className="text-4xl">🅰️</span>
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('match'); }}
         className="bg-purple-400 text-white p-6 rounded-[2.5rem] border-b-8 border-purple-600 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">ছবি মেলাও 🖼️</h3>
            <p className="text-purple-100 font-bold text-sm">ছবির সাথে নাম মেলাও</p>
          </div>
          <span className="text-4xl">🐱</span>
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('mathNinja'); }}
         className="bg-red-500 text-white p-6 rounded-[2.5rem] border-b-8 border-red-700 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">গণিত নিনজা 🥷</h3>
            <p className="text-red-100 font-bold text-sm">দ্রুত উত্তর দাও!</p>
          </div>
          <Zap size={40} />
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('audioQuiz'); }}
         className="bg-blue-500 text-white p-6 rounded-[2.5rem] border-b-8 border-blue-700 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">শব্দ শিকারি 👂</h3>
            <p className="text-blue-100 font-bold text-sm">শুনে ছবি খুঁজো</p>
          </div>
          <Headphones size={40} />
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('color'); }}
         className="bg-pink-400 text-white p-6 rounded-[2.5rem] border-b-8 border-pink-600 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">রঙ চেনো 🎨</h3>
            <p className="text-pink-100 font-bold text-sm">সঠিক রঙটি বাছো</p>
          </div>
          <span className="text-4xl">🌈</span>
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('memory'); }}
         className="bg-teal-400 text-white p-6 rounded-[2.5rem] border-b-8 border-teal-600 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">স্মৃতি খেলা 🧠</h3>
            <p className="text-teal-100 font-bold text-sm">জোড়া খুঁজে বের করো</p>
          </div>
          <span className="text-4xl">🃏</span>
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('shapeHunt'); }}
         className="bg-rose-400 text-white p-6 rounded-[2.5rem] border-b-8 border-rose-600 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">আকৃতি খুঁজি 📐</h3>
            <p className="text-rose-100 font-bold text-sm">জ্যামিতিক আকার চেনো</p>
          </div>
          <Shapes size={40} />
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('corners'); }}
         className="bg-emerald-400 text-white p-6 rounded-[2.5rem] border-b-8 border-emerald-600 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">কোনা গুণি 🔢</h3>
            <p className="text-emerald-100 font-bold text-sm">কয়টি কোনা আছে?</p>
          </div>
          <Triangle size={40} />
       </button>

       <button 
         onClick={() => { playSound('pop'); setActiveGame('oddone'); }}
         className="md:col-span-2 bg-yellow-400 text-white p-6 rounded-[2.5rem] border-b-8 border-yellow-600 flex items-center justify-between shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
       >
          <div className="text-left">
            <h3 className="text-2xl font-black mb-1">আলাদা কোনটি? 🤔</h3>
            <p className="text-yellow-100 font-bold text-sm">ভিন্ন ছবিটি খুঁজে বের করো</p>
          </div>
          <span className="text-4xl">❓</span>
       </button>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-indigo-200">
      <div className="bg-indigo-100 p-6 border-b-4 border-indigo-200 flex items-center justify-between">
         <div className="flex items-center gap-4">
             {activeGame !== 'menu' && (
                 <button onClick={() => { playSound('click'); setActiveGame('menu'); }} className="bg-white p-2 rounded-full border-2 border-indigo-300 active:scale-90 transition-transform">
                     <RefreshCcw className="text-indigo-600" />
                 </button>
             )}
            <h2 className="text-3xl font-black text-indigo-800">খেলার জগৎ</h2>
         </div>
         <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border-2 border-yellow-300">
             <Star className="text-yellow-500 fill-current animate-spin-slow" />
             <span className="text-2xl font-black text-yellow-700">{score}</span>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-[#F5F7FF]">
         {activeGame === 'menu' && renderMenu()}
         {activeGame === 'puzzle' && <PuzzleGame onWin={() => setScore(s => s + 5)} />}
         {activeGame === 'match' && <MatchGame onWin={() => setScore(s => s + 5)} />}
         {activeGame === 'color' && <ColorGame onWin={() => setScore(s => s + 5)} />}
         {activeGame === 'memory' && <MemoryGame onWin={() => setScore(s => s + 10)} />}
         {activeGame === 'oddone' && <OddOneOutGame onWin={() => setScore(s => s + 5)} />}
         {activeGame === 'shapeHunt' && <ShapeHuntGame onWin={() => setScore(s => s + 5)} />}
         {activeGame === 'corners' && <CountCornersGame onWin={() => setScore(s => s + 5)} />}
         {activeGame === 'mathNinja' && <MathNinjaGame onWin={() => setScore(s => s + 10)} />}
         {activeGame === 'audioQuiz' && <AudioQuizGame onWin={() => setScore(s => s + 5)} />}
      </div>
    </div>
  );
};

// --- Existing Games ---

const PuzzleGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const [qIndex, setQIndex] = useState(0);
    const questions = [
        { word: 'B_LL', answer: 'A', options: ['A', 'E', 'O'], emoji: '⚽' },
        { word: 'C_T', answer: 'A', options: ['U', 'A', 'I'], emoji: '🐱' },
        { word: 'FI_H', answer: 'S', options: ['S', 'Z', 'C'], emoji: '🐟' },
        { word: 'LI_N', answer: 'O', options: ['O', 'A', 'E'], emoji: '🦁' },
    ];
    const [msg, setMsg] = useState('');

    const handleAnswer = (opt: string) => {
        if (opt === questions[qIndex].answer) {
            playSound('success');
            setMsg('সঠিক! 🎉');
            onWin();
            setTimeout(() => {
                setMsg('');
                setQIndex(prev => (prev + 1) % questions.length);
            }, 1000);
        } else {
            playSound('wrong');
            setMsg('ভুল হয়েছে 😔');
        }
    };

    const q = questions[qIndex];

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
            <div className="text-8xl mb-6 animate-bounce">{q.emoji}</div>
            <h3 className="text-6xl font-black text-indigo-800 mb-10 tracking-widest bg-white px-8 py-4 rounded-3xl border-4 border-indigo-100 shadow-sm">
                {q.word.replace('_', '❓')}
            </h3>
            
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
                {q.options.map(opt => (
                    <button 
                        key={opt}
                        onClick={() => handleAnswer(opt)}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white text-4xl font-black py-6 rounded-2xl shadow-lg border-b-8 border-indigo-700 active:border-b-0 active:translate-y-2 transition-all"
                    >
                        {opt}
                    </button>
                ))}
            </div>
            {msg && <p className="mt-8 text-2xl font-bold text-green-600 animate-pulse">{msg}</p>}
        </div>
    );
};

const MatchGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const [qIndex, setQIndex] = useState(0);
    const pairs = [
        { target: 'Apple', emoji: '🍎', options: ['Apple', 'Banana', 'Grapes'] },
        { target: 'Car', emoji: '🚗', options: ['Bus', 'Car', 'Bike'] },
        { target: 'Lion', emoji: '🦁', options: ['Tiger', 'Lion', 'Bear'] },
        { target: 'Book', emoji: '📖', options: ['Pen', 'Book', 'Bag'] },
    ];
    const [msg, setMsg] = useState('');

    const handleGuess = (opt: string) => {
        if (opt === pairs[qIndex].target) {
            playSound('success');
            setMsg('দারুণ! 🌟');
            onWin();
            setTimeout(() => {
                setMsg('');
                setQIndex(prev => (prev + 1) % pairs.length);
            }, 1000);
        } else {
            playSound('wrong');
            setMsg('আবার চেষ্টা করো');
        }
    };
    const q = pairs[qIndex];

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
             <div className="text-9xl mb-8 animate-wiggle">{q.emoji}</div>
             <p className="text-gray-500 font-bold text-xl mb-6">এটা কী?</p>
             <div className="flex flex-col gap-4 w-full max-w-xs">
                 {q.options.map(opt => (
                     <button 
                        key={opt}
                        onClick={() => handleGuess(opt)}
                        className="bg-white border-4 border-purple-100 hover:bg-purple-50 text-purple-700 font-black text-2xl py-4 rounded-2xl shadow-sm transition-all active:scale-95"
                     >
                         {opt}
                     </button>
                 ))}
             </div>
             {msg && <p className="mt-6 text-2xl font-bold text-purple-600">{msg}</p>}
        </div>
    );
};

const ColorGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const [qIndex, setQIndex] = useState(0);
    const questions = [
        { colorName: 'লাল (Red)', hex: '#EF4444', options: ['#EF4444', '#3B82F6', '#10B981'] },
        { colorName: 'সবুজ (Green)', hex: '#10B981', options: ['#F59E0B', '#10B981', '#8B5CF6'] },
        { colorName: 'নীল (Blue)', hex: '#3B82F6', options: ['#3B82F6', '#EC4899', '#000000'] },
        { colorName: 'হলুদ (Yellow)', hex: '#FACC15', options: ['#EF4444', '#FACC15', '#8B5CF6'] },
    ];
    const [msg, setMsg] = useState('');

    const handleGuess = (hex: string) => {
        if (hex === questions[qIndex].hex) {
            playSound('success');
            setMsg('সঠিক! 🎨');
            onWin();
            setTimeout(() => {
                setMsg('');
                setQIndex(prev => (prev + 1) % questions.length);
            }, 1000);
        } else {
            playSound('wrong');
            setMsg('ভুল হয়েছে');
        }
    };
    const q = questions[qIndex];

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
             <h3 className="text-3xl font-black text-gray-700 mb-8">কোনটি <span style={{color: q.hex}}>{q.colorName}</span> রঙ?</h3>
             <div className="flex gap-6 justify-center">
                 {q.options.map((hex, i) => (
                     <button 
                        key={i}
                        onClick={() => handleGuess(hex)}
                        className="w-24 h-24 rounded-full border-8 border-white shadow-xl hover:scale-110 transition-transform ring-4 ring-gray-100 active:scale-95"
                        style={{ backgroundColor: hex }}
                     />
                 ))}
             </div>
             {msg && <p className="mt-8 text-2xl font-bold text-gray-600">{msg}</p>}
        </div>
    );
};

const MemoryGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const items = ['🐵', '🐶', '🦊', '🐸', '🐼', '🐷'];
    const [cards, setCards] = useState<{id: number, content: string, isFlipped: boolean, isMatched: boolean}[]>([]);
    const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
    const [isChecking, setIsChecking] = useState(false);

    useEffect(() => {
        shuffleCards();
    }, []);

    const shuffleCards = () => {
        const duplicated = [...items, ...items];
        const shuffled = duplicated
            .sort(() => Math.random() - 0.5)
            .map((item, index) => ({
                id: index,
                content: item,
                isFlipped: false,
                isMatched: false
            }));
        setCards(shuffled);
        setFlippedIndices([]);
        setIsChecking(false);
    };

    const handleCardClick = (index: number) => {
        if (isChecking || cards[index].isFlipped || cards[index].isMatched) return;

        playSound('pop');
        const newCards = [...cards];
        newCards[index].isFlipped = true;
        setCards(newCards);

        const newFlipped = [...flippedIndices, index];
        setFlippedIndices(newFlipped);

        if (newFlipped.length === 2) {
            setIsChecking(true);
            const [firstIndex, secondIndex] = newFlipped;
            
            if (newCards[firstIndex].content === newCards[secondIndex].content) {
                // Match
                setTimeout(() => {
                    playSound('success');
                    newCards[firstIndex].isMatched = true;
                    newCards[secondIndex].isMatched = true;
                    setCards(newCards);
                    setFlippedIndices([]);
                    setIsChecking(false);
                    onWin();
                    
                    if(newCards.every(c => c.isMatched)) {
                        setTimeout(shuffleCards, 2000);
                    }
                }, 500);
            } else {
                // No Match
                setTimeout(() => {
                    playSound('wrong');
                    newCards[firstIndex].isFlipped = false;
                    newCards[secondIndex].isFlipped = false;
                    setCards(newCards);
                    setFlippedIndices([]);
                    setIsChecking(false);
                }, 1000);
            }
        }
    };

    return (
        <div className="p-4 flex flex-col items-center h-full animate-fade-in-up">
            <h3 className="text-3xl font-black text-teal-800 mb-6">জোড়া মেলাও</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 w-full max-w-lg">
                {cards.map((card, index) => (
                    <button
                        key={card.id}
                        onClick={() => handleCardClick(index)}
                        className={`aspect-[3/4] rounded-2xl text-5xl flex items-center justify-center transition-all duration-300 transform perspective-1000 ${
                            card.isFlipped || card.isMatched 
                            ? 'bg-white border-4 border-teal-300 rotate-y-180 shadow-md' 
                            : 'bg-teal-500 border-b-8 border-teal-700 shadow-lg'
                        }`}
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        {(card.isFlipped || card.isMatched) ? card.content : '❓'}
                    </button>
                ))}
            </div>
            <button onClick={() => { playSound('click'); shuffleCards(); }} className="mt-8 bg-teal-100 text-teal-700 px-6 py-2 rounded-full font-bold">
                নতুন খেলা
            </button>
        </div>
    );
};

const OddOneOutGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const levels = [
        { items: ['🍎', '🍎', '🍌', '🍎'], correct: '🍌' },
        { items: ['🚗', '🚗', '🚗', '✈️'], correct: '✈️' },
        { items: ['🐮', '🐶', '🐶', '🐶'], correct: '🐮' },
        { items: ['⚽', '🏀', '⚽', '⚽'], correct: '🏀' },
        { items: ['🌞', '🌞', '🌙', '🌞'], correct: '🌙' },
    ];
    const [levelIndex, setLevelIndex] = useState(0);
    const [msg, setMsg] = useState('');

    const handleGuess = (item: string) => {
        if (item === levels[levelIndex].correct) {
            playSound('success');
            setMsg('সঠিক! 🎉');
            onWin();
            setTimeout(() => {
                setMsg('');
                setLevelIndex((prev) => (prev + 1) % levels.length);
            }, 1000);
        } else {
            playSound('wrong');
            setMsg('ভুল হয়েছে 😔');
        }
    };

    const currentLevel = levels[levelIndex];

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
            <h3 className="text-3xl font-black text-yellow-800 mb-2">আলাদা কোনটি?</h3>
            <p className="text-gray-500 font-bold mb-10">যে ছবিটি অন্যদের মতো নয়, তাতে ট্যাপ করো</p>

            <div className="grid grid-cols-2 gap-6 w-full max-w-xs">
                {currentLevel.items.map((item, i) => (
                    <button
                        key={i}
                        onClick={() => handleGuess(item)}
                        className="bg-white aspect-square rounded-[2rem] text-6xl shadow-lg border-b-8 border-yellow-200 active:border-b-0 active:translate-y-2 transition-all hover:scale-105 flex items-center justify-center"
                    >
                        {item}
                    </button>
                ))}
            </div>
            
            {msg && <p className="mt-8 text-2xl font-bold text-green-600 animate-bounce">{msg}</p>}
        </div>
    );
};

const ShapeHuntGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const [qIndex, setQIndex] = useState(0);
    const questions = [
        { targetName: 'বৃত্ত (Circle)', targetIcon: '⭕', correct: '⚽', options: ['⚽', '🎁', '🔺'], correctIndex: 0 },
        { targetName: 'বর্গ (Square)', targetIcon: '🟥', correct: '📦', options: ['🥚', '📦', '🍕'], correctIndex: 1 },
        { targetName: 'ত্রিভুজ (Triangle)', targetIcon: '🔺', correct: '🍕', options: ['🍕', '🍪', '📱'], correctIndex: 0 },
        { targetName: 'আয়তক্ষেত্র (Rectangle)', targetIcon: '▭', correct: '📘', options: ['📘', '⚽', '🍦'], correctIndex: 0 },
    ];
    const [msg, setMsg] = useState('');

    const handleGuess = (opt: string) => {
        if (opt === questions[qIndex].correct) {
            playSound('success');
            setMsg('সঠিক! 🎉');
            onWin();
            setTimeout(() => {
                setMsg('');
                setQIndex(prev => (prev + 1) % questions.length);
            }, 1000);
        } else {
            playSound('wrong');
            setMsg('আবার চেষ্টা করো');
        }
    };

    const q = questions[qIndex];

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
            <h3 className="text-3xl font-black text-rose-800 mb-4">আকৃতি খুঁজি</h3>
            <div className="bg-white p-6 rounded-3xl border-4 border-rose-100 mb-8 shadow-sm">
                <span className="text-8xl block mb-2 animate-bounce">{q.targetIcon}</span>
                <p className="text-xl font-bold text-gray-600">কোনটি {q.targetName}?</p>
            </div>

            <div className="flex gap-6 justify-center">
                {q.options.map((opt, i) => (
                    <button 
                        key={i}
                        onClick={() => handleGuess(opt)}
                        className="bg-white p-6 rounded-[2rem] text-6xl shadow-lg border-b-8 border-rose-200 active:border-b-0 active:translate-y-2 transition-all hover:scale-110"
                    >
                        {opt}
                    </button>
                ))}
            </div>
            {msg && <p className="mt-8 text-2xl font-bold text-green-600">{msg}</p>}
        </div>
    );
};

const CountCornersGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const [qIndex, setQIndex] = useState(0);
    const questions = [
        { shape: '🔺', corners: 3, name: 'ত্রিভুজ' },
        { shape: '🟥', corners: 4, name: 'বর্গ' },
        { shape: '🟡', corners: 0, name: 'বৃত্ত' },
        { shape: '🔷', corners: 4, name: 'রম্বস' },
        { shape: '⬠', corners: 5, name: 'পঞ্চভুজ' },
    ];
    const [msg, setMsg] = useState('');

    const handleGuess = (ans: number) => {
        if (ans === questions[qIndex].corners) {
            playSound('success');
            setMsg('সঠিক! 🎉');
            onWin();
            setTimeout(() => {
                setMsg('');
                setQIndex(prev => (prev + 1) % questions.length);
            }, 1000);
        } else {
            playSound('wrong');
            setMsg('ভুল হয়েছে');
        }
    };

    const q = questions[qIndex];
    const options = [0, 3, 4, 5].sort(() => Math.random() - 0.5);

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
            <h3 className="text-3xl font-black text-emerald-800 mb-4">কোনা গুণি</h3>
            <div className="bg-white p-8 rounded-full border-8 border-emerald-100 mb-8 shadow-md w-48 h-48 flex items-center justify-center">
                <span className="text-8xl animate-wiggle">{q.shape}</span>
            </div>
            <p className="text-xl font-bold text-gray-500 mb-8">এর কয়টি কোনা আছে?</p>

            <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                {options.map((opt) => (
                    <button 
                        key={opt}
                        onClick={() => handleGuess(opt)}
                        className="bg-emerald-500 text-white text-4xl font-black py-4 rounded-2xl shadow-lg border-b-8 border-emerald-700 active:border-b-0 active:translate-y-2 transition-all hover:bg-emerald-600"
                    >
                        {opt === 0 ? 'নেই' : opt}
                    </button>
                ))}
            </div>
            {msg && <p className="mt-8 text-2xl font-bold text-emerald-600">{msg}</p>}
        </div>
    );
};

// --- New Games ---

const MathNinjaGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const [question, setQuestion] = useState({ q: '', a: 0 });
    const [options, setOptions] = useState<number[]>([]);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        generateQuestion();
    }, []);

    const generateQuestion = () => {
        const n1 = Math.floor(Math.random() * 10) + 1;
        const n2 = Math.floor(Math.random() * 10) + 1;
        const isAdd = Math.random() > 0.5;
        const ans = isAdd ? n1 + n2 : n1 > n2 ? n1 - n2 : n2 - n1;
        const finalN1 = isAdd ? n1 : n1 > n2 ? n1 : n2;
        const finalN2 = isAdd ? n2 : n1 > n2 ? n2 : n1;
        
        setQuestion({ q: `${finalN1} ${isAdd ? '+' : '-'} ${finalN2} = ?`, a: ans });

        const opts = new Set<number>();
        opts.add(ans);
        while(opts.size < 3) {
            opts.add(Math.floor(Math.random() * 20));
        }
        setOptions(Array.from(opts).sort(() => Math.random() - 0.5));
    };

    const handleAnswer = (ans: number) => {
        if (ans === question.a) {
            playSound('success');
            setMsg('দ্রুত! 🔥');
            onWin();
            setTimeout(() => {
                setMsg('');
                generateQuestion();
            }, 800);
        } else {
            playSound('wrong');
            setMsg('উফ! 🥶');
        }
    };

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
            <h3 className="text-3xl font-black text-red-800 mb-2">গণিত নিনজা 🥷</h3>
            <p className="text-gray-500 font-bold mb-8">দ্রুত সঠিক উত্তর দাও!</p>
            
            <div className="bg-white px-10 py-8 rounded-[3rem] border-4 border-red-100 mb-10 shadow-lg transform rotate-1">
                <span className="text-6xl font-black text-gray-800">{question.q}</span>
            </div>

            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
                {options.map((opt, i) => (
                    <button 
                        key={i}
                        onClick={() => handleAnswer(opt)}
                        className="bg-red-500 hover:bg-red-600 text-white text-4xl font-black py-6 rounded-2xl shadow-xl border-b-8 border-red-700 active:border-b-0 active:translate-y-2 transition-all"
                    >
                        {opt}
                    </button>
                ))}
            </div>
            {msg && <p className={`mt-8 text-3xl font-black animate-ping ${msg.includes('দ্রুত') ? 'text-green-500' : 'text-red-500'}`}>{msg}</p>}
        </div>
    );
};

const AudioQuizGame: React.FC<{onWin: () => void}> = ({onWin}) => {
    const items = [
        { word: 'সিংহ', emoji: '🦁' },
        { word: 'আপেল', emoji: '🍎' },
        { word: 'গাড়ি', emoji: '🚗' },
        { word: 'বল', emoji: '⚽' },
        { word: 'বিড়াল', emoji: '🐱' },
        { word: 'কলা', emoji: '🍌' }
    ];
    
    const [target, setTarget] = useState(items[0]);
    const [options, setOptions] = useState<typeof items>([]);
    const [msg, setMsg] = useState('');

    useEffect(() => {
        newRound();
    }, []);

    const newRound = () => {
        const newTarget = items[Math.floor(Math.random() * items.length)];
        setTarget(newTarget);
        
        const opts = new Set<typeof items[0]>();
        opts.add(newTarget);
        while(opts.size < 4) {
            opts.add(items[Math.floor(Math.random() * items.length)]);
        }
        setOptions(Array.from(opts).sort(() => Math.random() - 0.5));
        
        // Auto speak after a slight delay
        setTimeout(() => speak(`${newTarget.word} কোথায়?`, 'bn-BD'), 500);
    };

    const handleGuess = (item: typeof items[0]) => {
        if (item.word === target.word) {
            playSound('success');
            setMsg('সাবাশ! 🎧');
            onWin();
            setTimeout(() => {
                setMsg('');
                newRound();
            }, 1000);
        } else {
            playSound('wrong');
            setMsg('আবার শোনো');
        }
    };

    return (
        <div className="p-8 flex flex-col items-center justify-center h-full text-center animate-fade-in-up">
            <h3 className="text-3xl font-black text-blue-800 mb-6">শব্দ শিকারি 👂</h3>
            
            <button 
                onClick={() => { playSound('pop'); speak(`${target.word} কোথায়?`, 'bn-BD'); }}
                className="bg-blue-100 text-blue-600 px-8 py-4 rounded-full font-bold text-xl mb-10 shadow-md border-b-4 border-blue-200 active:scale-95 flex items-center gap-3 animate-pulse"
            >
                <Headphones /> শব্দটি আবার শোনো
            </button>

            <div className="grid grid-cols-2 gap-6 w-full max-w-xs">
                {options.map((item, i) => (
                    <button
                        key={i}
                        onClick={() => handleGuess(item)}
                        className="bg-white aspect-square rounded-[2.5rem] text-6xl shadow-lg border-b-8 border-blue-100 active:border-b-0 active:translate-y-2 transition-all hover:scale-105 flex items-center justify-center"
                    >
                        {item.emoji}
                    </button>
                ))}
            </div>
            
            {msg && <p className="mt-8 text-2xl font-bold text-blue-600">{msg}</p>}
        </div>
    );
};

export default GameZone;
