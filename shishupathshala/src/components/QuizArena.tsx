
import React, { useState } from 'react';
import { generateQuiz } from '../services/geminiService';
import { QuizQuestion, Difficulty } from '../types';
import { Brain, CheckCircle, XCircle, Award, Play, Star, WifiOff } from 'lucide-react';
import { playSound } from '../services/audioService';

const offlineQuestions: Record<string, QuizQuestion[]> = {
  general: [
    { question: 'বাংলাদেশের জাতীয় ফল কোনটি?', options: ['আম', 'কাঁঠাল', 'লিচু'], correctAnswer: 'কাঁঠাল', explanation: 'কাঁঠাল বাংলাদেশের জাতীয় ফল।' },
    { question: 'রাজা বনের পশু কে?', options: ['বাঘ', 'সিংহ', 'হাতি'], correctAnswer: 'সিংহ', explanation: 'সিংহকে পশুর রাজা বলা হয়।' },
    { question: 'সূর্য কোন দিকে ওঠে?', options: ['পশ্চিম', 'পূর্ব', 'উত্তর'], correctAnswer: 'পূর্ব', explanation: 'সূর্য পূর্ব দিকে ওঠে।' },
    { question: 'মাছের রাজা কে?', options: ['ইলিশ', 'রুই', 'কাতলা'], correctAnswer: 'ইলিশ', explanation: 'ইলিশ আমাদের জাতীয় মাছ।' },
    { question: 'আকাশের রং কী?', options: ['নীল', 'সবুজ', 'লাল'], correctAnswer: 'নীল', explanation: 'সাধারণত আকাশ নীল দেখায়।' },
  ]
};

const QuizArena: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.EASY);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answerStatus, setAnswerStatus] = useState<'correct' | 'wrong' | null>(null);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  const startQuiz = async () => {
    playSound('click');
    setLoading(true);
    setQuestions([]);
    setShowResult(false);
    setScore(0);
    setCurrentQuestionIndex(0);
    setIsOfflineMode(false);
    
    if (!navigator.onLine) {
        // Offline Mode
        setTimeout(() => {
            setQuestions(offlineQuestions.general);
            setIsOfflineMode(true);
            setLoading(false);
            playSound('pop');
        }, 1500);
        return;
    }

    // Online Mode
    const quizData = await generateQuiz(topic || 'সাধারণ জ্ঞান', difficulty);
    
    if (quizData && quizData.length > 0) {
        setQuestions(quizData);
    } else {
        // Fallback if API fails
        setQuestions(offlineQuestions.general);
        setIsOfflineMode(true);
    }
    setLoading(false);
  };

  const handleAnswer = (option: string) => {
    if (selectedOption) return; 
    
    setSelectedOption(option);
    const correct = questions[currentQuestionIndex].correctAnswer;
    
    if (option === correct) {
      playSound('success');
      setAnswerStatus('correct');
      setScore(s => s + 1);
    } else {
      playSound('wrong');
      setAnswerStatus('wrong');
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedOption(null);
        setAnswerStatus(null);
      } else {
        setShowResult(true);
        playSound('success');
      }
    }, 2000);
  };

  if (loading) {
    return (
        <div className="flex flex-col items-center justify-center h-96 bg-white rounded-[3rem] shadow-xl border-8 border-blue-200 p-8 animate-pulse">
            <div className="animate-bounce text-6xl mb-4">🦊</div>
            <p className="text-3xl text-blue-600 font-black">প্রশ্ন তৈরি হচ্ছে...</p>
        </div>
    );
  }

  if (showResult) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-10 bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] text-center border-8 border-blue-300 animate-fade-in-up">
        <div className="mb-6 relative">
             <Award className="w-40 h-40 text-yellow-400 drop-shadow-md" />
             <Star className="w-12 h-12 text-yellow-200 absolute top-0 right-0 animate-ping" />
        </div>
        <h2 className="text-5xl font-black text-gray-800 mb-4">অভিনন্দন! 🎉</h2>
        <div className="bg-blue-50 px-8 py-4 rounded-3xl border-4 border-blue-100 mb-8">
            <p className="text-3xl font-bold text-blue-800">তোমার স্কোর: {score} / {questions.length}</p>
        </div>
        <button 
          onClick={() => { playSound('pop'); setQuestions([]); setTopic(''); }}
          className="bg-blue-500 text-white px-10 py-5 rounded-full font-black text-2xl hover:bg-blue-600 active:translate-y-2 active:border-b-0 border-b-8 border-blue-700 transition shadow-xl"
        >
          আবার খেলো 🚀
        </button>
      </div>
    );
  }

  if (questions.length > 0) {
    const q = questions[currentQuestionIndex];
    return (
      <div className="bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] p-6 md:p-10 max-w-3xl mx-auto border-8 border-blue-200 animate-fade-in-up">
        {/* Progress */}
        <div className="flex justify-between items-center mb-8">
            <div className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-black text-xl">
                প্রশ্ন {currentQuestionIndex + 1}/{questions.length}
            </div>
            
            {isOfflineMode && (
                <div className="flex items-center gap-1 text-gray-400 font-bold bg-gray-100 px-3 py-1 rounded-full text-sm">
                    <WifiOff size={14}/> অফলাইন
                </div>
            )}

            <div className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full font-black text-xl flex items-center gap-2">
                <Star className="fill-current w-5 h-5" /> {score}
            </div>
        </div>

        <h3 className="text-3xl md:text-4xl font-black text-gray-700 mb-8 leading-tight">{q.question}</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {q.options.map((opt, idx) => {
            let btnClass = "p-6 rounded-3xl border-b-8 text-left font-bold text-xl md:text-2xl transition-all relative overflow-hidden ";
            
            if (selectedOption === opt) {
                if (answerStatus === 'correct') btnClass += "bg-green-500 border-green-700 text-white scale-105";
                else if (answerStatus === 'wrong') btnClass += "bg-red-500 border-red-700 text-white";
            } else if (selectedOption && opt === q.correctAnswer) {
                btnClass += "bg-green-100 border-green-300 text-green-800";
            } else {
                btnClass += "bg-blue-50 border-blue-200 hover:border-blue-400 hover:bg-blue-100 text-blue-900 active:translate-y-2 active:border-b-0";
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                disabled={!!selectedOption}
                className={btnClass}
              >
                {opt}
                {selectedOption === opt && answerStatus === 'correct' && <CheckCircle className="absolute top-4 right-4 text-white/50 w-8 h-8" />}
                {selectedOption === opt && answerStatus === 'wrong' && <XCircle className="absolute top-4 right-4 text-white/50 w-8 h-8" />}
              </button>
            );
          })}
        </div>

        {answerStatus && (
            <div className={`p-6 rounded-3xl animate-bounce-in ${answerStatus === 'correct' ? 'bg-green-100 border-l-8 border-green-500 text-green-900' : 'bg-red-100 border-l-8 border-red-500 text-red-900'}`}>
                <div className="flex items-center font-black text-xl mb-2">
                    {answerStatus === 'correct' ? '🎉 দারুণ!' : '🤔 উফ!'}
                </div>
                <p className="text-lg font-medium">{q.explanation}</p>
            </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] p-8 max-w-xl mx-auto border-8 border-blue-200 text-center animate-fade-in-up">
      <div className="mb-6 animate-bounce">
        <span className="text-8xl">🦊</span>
      </div>
      <h2 className="text-4xl font-black text-gray-800 mb-8">বুদ্ধির খেলা</h2>
      
      <div className="space-y-6 text-left">
        <div>
          <label className="block text-gray-600 mb-3 font-bold text-xl ml-2">কী বিষয়ে কুইজ?</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full border-4 border-blue-100 bg-blue-50 rounded-2xl p-4 text-xl font-bold focus:border-blue-400 focus:outline-none focus:bg-white transition-colors placeholder-blue-300 text-gray-700"
            placeholder="উদাহরণ: ফুল, ফল, বাঘ"
          />
        </div>
        
        <div>
          <label className="block text-gray-600 mb-3 font-bold text-xl ml-2">কেমন কঠিন?</label>
          <div className="flex gap-3">
            {Object.values(Difficulty).map((d) => (
              <button
                key={d}
                onClick={() => { playSound('pop'); setDifficulty(d); }}
                className={`flex-1 py-3 rounded-2xl font-bold text-lg border-b-4 transition-all active:translate-y-1 active:border-b-0 ${
                  difficulty === d 
                  ? 'bg-blue-500 text-white border-blue-700' 
                  : 'bg-gray-100 text-gray-500 border-gray-300 hover:bg-gray-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startQuiz}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-black text-2xl py-5 rounded-3xl shadow-xl mt-8 flex items-center justify-center transition-all active:scale-95 active:border-b-0 border-b-8 border-blue-700"
        >
          <Play className="mr-3 fill-white" /> খেলা শুরু
        </button>

        {!navigator.onLine && (
            <p className="text-center text-red-400 font-bold text-sm bg-red-50 p-2 rounded-lg">
                <WifiOff size={16} className="inline mr-1"/> ইন্টারনেট নেই? অফলাইন কুইজ চালু হবে।
            </p>
        )}
      </div>
    </div>
  );
};

export default QuizArena;
