
import React, { useState, useEffect } from 'react';
import { Music, Play, Pause, ArrowLeft, Star, Heart } from 'lucide-react';
import { playSound } from '../services/audioService';

type Language = 'bangla' | 'english';

interface Rhyme {
  id: string;
  title: string;
  lyrics: string;
  icon: string;
  color: string;
  lang: string;
}

const RhymesSection: React.FC = () => {
  const [activeLang, setActiveLang] = useState<Language>('bangla');
  const [activeRhyme, setActiveRhyme] = useState<Rhyme | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const rhymes: Record<Language, Rhyme[]> = {
    bangla: [
      {
        id: '1',
        title: 'আতা গাছে তোতা পাখি',
        lyrics: "আতা গাছে তোতা পাখি\nডালিম গাছে মৌ।\nএত ডাকি তবু কথা\nকও না কেন বউ?",
        icon: '🦜',
        color: 'bg-green-100 border-green-300 text-green-800',
        lang: 'bn-BD'
      },
      {
        id: '2',
        title: 'আম পাতা জোড়া জোড়া',
        lyrics: "আম পাতা জোড়া জোড়া\nমারব চাবুক চড়ব ঘোড়া।\nওরে বুবু সরে দাঁড়া\nআসছে আমার পাগলা ঘোড়া।",
        icon: '🐎',
        color: 'bg-orange-100 border-orange-300 text-orange-800',
        lang: 'bn-BD'
      },
      {
        id: '3',
        title: 'ভোর হলো',
        lyrics: "ভোর হলো দোর খোলো\nখুকুমণি ওঠ রে!\nঐ ডাকে জুঁই শাখে\nফুল-খুকী ছোট রে!",
        icon: '🌅',
        color: 'bg-yellow-100 border-yellow-300 text-yellow-800',
        lang: 'bn-BD'
      },
      {
        id: '4',
        title: 'হাট্টিমা টিম টিম',
        lyrics: "হাট্টিমা টিম টিম\nতারা মাঠে পাড়ে ডিম।\nতাদের খাড়া দুটো শিং\nতারা হাট্টিমা টিম টিম।",
        icon: '🥚',
        color: 'bg-blue-100 border-blue-300 text-blue-800',
        lang: 'bn-BD'
      }
    ],
    english: [
      {
        id: '5',
        title: 'Twinkle Twinkle',
        lyrics: "Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.",
        icon: '✨',
        color: 'bg-indigo-100 border-indigo-300 text-indigo-800',
        lang: 'en-US'
      },
      {
        id: '6',
        title: 'Humpty Dumpty',
        lyrics: "Humpty Dumpty sat on a wall,\nHumpty Dumpty had a great fall.\nAll the king's horses and all the king's men\nCouldn't put Humpty together again.",
        icon: '🥚',
        color: 'bg-red-100 border-red-300 text-red-800',
        lang: 'en-US'
      },
      {
        id: '7',
        title: 'Johnny Johnny',
        lyrics: "Johnny, Johnny.\nYes, Papa?\nEating sugar?\nNo, Papa.\nTelling lies?\nNo, Papa.\nOpen your mouth.\nHa, ha, ha!",
        icon: '👦',
        color: 'bg-purple-100 border-purple-300 text-purple-800',
        lang: 'en-US'
      },
      {
        id: '8',
        title: 'Rain Rain Go Away',
        lyrics: "Rain, rain, go away,\nCome again another day.\nLittle Johnny wants to play,\nRain, rain, go away.",
        icon: '🌧️',
        color: 'bg-sky-100 border-sky-300 text-sky-800',
        lang: 'en-US'
      }
    ]
  };

  useEffect(() => {
    if (!activeRhyme || !isPlaying) {
      window.speechSynthesis.cancel();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(activeRhyme.lyrics);
    utterance.lang = activeRhyme.lang;
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    
    utterance.onend = () => setIsPlaying(false);
    
    window.speechSynthesis.speak(utterance);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [isPlaying, activeRhyme]);

  const handlePlayPause = () => {
    playSound('pop');
    setIsPlaying(!isPlaying);
  };

  const handleClose = () => {
    playSound('click');
    setActiveRhyme(null);
    setIsPlaying(false);
  };

  if (activeRhyme) {
    return (
      <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-pink-200 relative">
         <div className={`p-8 h-full flex flex-col items-center justify-center text-center space-y-8 ${activeRhyme.color} bg-opacity-30`}>
            
            <button 
                onClick={handleClose}
                className="absolute top-6 left-6 bg-white p-3 rounded-full shadow-lg border-2 border-gray-200 active:scale-95"
            >
                <ArrowLeft size={32} className="text-gray-600" />
            </button>

            <div className="bg-white p-8 rounded-full shadow-2xl animate-bounce-slow border-4 border-white">
                <span className="text-8xl">{activeRhyme.icon}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-gray-800 drop-shadow-sm">{activeRhyme.title}</h2>
            
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl shadow-sm max-w-lg w-full">
                <p className="text-2xl md:text-3xl font-medium whitespace-pre-line leading-relaxed text-gray-700 font-serif">
                    {activeRhyme.lyrics}
                </p>
            </div>

            <button
                onClick={handlePlayPause}
                className={`w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 border-4 border-white ${isPlaying ? 'bg-red-500' : 'bg-green-500'}`}
            >
                {isPlaying ? <Pause className="text-white fill-white w-10 h-10" /> : <Play className="text-white fill-white w-10 h-10 ml-2" />}
            </button>
         </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-purple-200">
      {/* Header */}
      <div className="bg-purple-100 p-6 border-b-4 border-purple-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded-full border-2 border-purple-300">
                <Music className="text-purple-500" />
            </div>
            <h2 className="text-3xl font-black text-purple-800">ছড়া ও কবিতা</h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-4 gap-4 bg-purple-50">
        <button
            onClick={() => { playSound('pop'); setActiveLang('bangla'); }}
            className={`flex-1 py-4 rounded-2xl font-black text-xl shadow-sm transition-all border-b-4 active:border-b-0 active:translate-y-1 ${activeLang === 'bangla' ? 'bg-green-500 text-white border-green-700' : 'bg-white text-gray-500 border-gray-200'}`}
        >
            বাংলা ছড়া 🇧🇩
        </button>
        <button
            onClick={() => { playSound('pop'); setActiveLang('english'); }}
            className={`flex-1 py-4 rounded-2xl font-black text-xl shadow-sm transition-all border-b-4 active:border-b-0 active:translate-y-1 ${activeLang === 'english' ? 'bg-blue-500 text-white border-blue-700' : 'bg-white text-gray-500 border-gray-200'}`}
        >
            English Rhymes 🇬🇧
        </button>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#FDF7FF]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rhymes[activeLang].map((rhyme) => (
                <button
                    key={rhyme.id}
                    onClick={() => { playSound('pop'); setActiveRhyme(rhyme); }}
                    className={`p-6 rounded-[2rem] border-b-8 active:border-b-0 active:translate-y-2 transition-all text-left group hover:scale-[1.02] shadow-lg flex items-center gap-4 ${rhyme.color} bg-white`}
                >
                    <div className="text-5xl group-hover:rotate-12 transition-transform duration-300">
                        {rhyme.icon}
                    </div>
                    <div>
                        <h3 className="text-2xl font-black mb-1">{rhyme.title}</h3>
                        <p className="opacity-70 font-bold text-sm">শুনতে ট্যাপ করো</p>
                    </div>
                    <div className="ml-auto bg-white/50 p-3 rounded-full">
                        <Play size={24} className="fill-current opacity-80" />
                    </div>
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default RhymesSection;
