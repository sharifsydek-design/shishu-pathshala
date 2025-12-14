
import React, { useState, useEffect } from 'react';
import { RefreshCw, Check, Star, Trophy } from 'lucide-react';
import { playSound } from '../services/audioService';

const MathGame: React.FC = () => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operator, setOperator] = useState('+');
  const [userAnswer, setUserAnswer] = useState('');
  const [message, setMessage] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const generateProblem = () => {
    const ops = ['+', '-'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let n1 = Math.floor(Math.random() * 20) + 1;
    let n2 = Math.floor(Math.random() * 10) + 1;

    if (op === '-' && n1 < n2) {
      [n1, n2] = [n2, n1];
    }

    setNum1(n1);
    setNum2(n2);
    setOperator(op);
    setUserAnswer('');
    setMessage('');
    setIsCorrect(null);
  };

  useEffect(() => {
    generateProblem();
  }, []);

  const checkAnswer = () => {
    const val = parseInt(userAnswer);
    let correctAnswer = 0;
    if (operator === '+') correctAnswer = num1 + num2;
    else correctAnswer = num1 - num2;

    if (val === correctAnswer) {
      playSound('success');
      setMessage('অসাধারণ! 🎉');
      setScore(s => s + 10);
      setIsCorrect(true);
      setTimeout(generateProblem, 2000);
    } else {
      playSound('wrong');
      setMessage('আবার চেষ্টা করো 💪');
      setIsCorrect(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 md:p-10 bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] max-w-xl mx-auto border-8 border-yellow-300">
      
      {/* Header */}
      <div className="flex items-center justify-between w-full mb-8">
        <div className="flex items-center gap-3">
            <span className="text-5xl">🦁</span>
            <h2 className="text-3xl font-black text-gray-700">গণিত খেলা</h2>
        </div>
        <div className="flex items-center bg-yellow-100 px-6 py-3 rounded-full border-4 border-yellow-200">
          <Star className="text-yellow-500 w-8 h-8 mr-2 fill-current animate-spin-slow" />
          <span className="text-3xl font-black text-yellow-600">{score}</span>
        </div>
      </div>

      {/* Problem Display */}
      <div className="flex items-center justify-center space-x-4 text-7xl md:text-8xl font-black text-gray-700 mb-10 bg-gray-50 p-8 rounded-[2rem] border-4 border-gray-100 w-full shadow-inner relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle,_#d1d5db_1px,_transparent_1px)] bg-[size:20px_20px]"></div>
        <span className="z-10">{num1}</span>
        <span className="text-yellow-500 z-10">{operator}</span>
        <span className="z-10">{num2}</span>
        <span className="text-gray-400 z-10">=</span>
        <span className="text-yellow-500 z-10">?</span>
      </div>

      {/* Input */}
      <input
        type="number"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        className="w-full text-center text-6xl font-black border-b-8 border-indigo-200 bg-indigo-50 rounded-2xl p-6 mb-8 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all text-indigo-900 placeholder-indigo-200"
        placeholder="?"
      />

      {/* Actions */}
      <div className="grid grid-cols-4 gap-4 w-full h-24">
        <button
          onClick={checkAnswer}
          className="col-span-3 bg-green-500 hover:bg-green-600 active:translate-y-2 active:border-b-0 border-b-8 border-green-700 text-white text-3xl font-black rounded-3xl shadow-xl flex items-center justify-center transition-all"
        >
          <Check className="w-10 h-10 mr-3" strokeWidth={4} />
          যাচাই করো
        </button>
        <button
          onClick={() => { playSound('pop'); generateProblem(); }}
          className="col-span-1 bg-gray-200 hover:bg-gray-300 active:translate-y-2 active:border-b-0 border-b-8 border-gray-400 text-gray-600 rounded-3xl transition-all flex items-center justify-center"
        >
          <RefreshCw className="w-10 h-10" strokeWidth={3} />
        </button>
      </div>

      {/* Feedback Message */}
      {message && (
        <div className={`mt-8 text-4xl font-black ${isCorrect ? 'text-green-500' : 'text-red-400'} animate-bounce text-center drop-shadow-sm`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default MathGame;
