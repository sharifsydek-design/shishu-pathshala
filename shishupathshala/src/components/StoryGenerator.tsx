
import React, { useState } from 'react';
import { BookOpen, Sparkles, Send, Volume2 } from 'lucide-react';
import { generateStory } from '../services/geminiService';
import { playSound, speak } from '../services/audioService';

const StoryGenerator: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    playSound('pop');
    setLoading(true);
    setStory('');
    const result = await generateStory(topic);
    setStory(result);
    setLoading(false);
    playSound('success');
  };

  const handleReadStory = () => {
      if(story) {
          playSound('click');
          speak(story);
      }
  };

  const suggestions = ['🦁 বনের রাজা', '🚀 চাঁদের দেশে', '🌧️ বৃষ্টির দিন', '🐱 সাহসিকতা'];

  return (
    <div className="bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] p-6 md:p-8 max-w-2xl mx-auto border-8 border-purple-200 h-full flex flex-col min-h-[600px]">
      
      {/* Header */}
      <div className="flex items-center mb-6 text-purple-600 border-b-4 border-purple-100 pb-4">
        <span className="text-6xl mr-4">🦉</span>
        <div>
            <h2 className="text-4xl font-black text-gray-800">গল্পের ঝুড়ি</h2>
            <p className="text-purple-400 font-bold">তোমার পছন্দমতো গল্প বানাও</p>
        </div>
      </div>

      <div className="space-y-6 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="flex-1 border-4 border-purple-100 bg-purple-50 rounded-2xl p-4 text-2xl font-bold focus:outline-none focus:border-purple-400 text-gray-700 placeholder-purple-200"
            placeholder="কীসের গল্প চাই?..."
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !topic}
            className="bg-purple-500 hover:bg-purple-600 active:translate-y-2 active:border-b-0 border-b-8 border-purple-700 text-white p-4 rounded-2xl transition-all disabled:opacity-50 disabled:active:translate-y-0"
          >
            {loading ? <Sparkles className="w-8 h-8 animate-spin" /> : <Send className="w-8 h-8" />}
          </button>
        </div>
        
        <div className="flex flex-wrap gap-3">
            {suggestions.map(s => (
                <button 
                    key={s} 
                    onClick={() => { playSound('pop'); setTopic(s); }}
                    className="bg-white text-purple-600 px-4 py-2 rounded-xl text-lg font-bold hover:bg-purple-100 border-2 border-purple-200 transition-colors shadow-sm"
                >
                    {s}
                </button>
            ))}
        </div>
      </div>

      {/* Story Display Area */}
      <div className="flex-1 bg-[#FFF9F0] rounded-[2rem] p-8 overflow-y-auto border-4 border-[#FFE4C4] shadow-inner relative">
        <div className="absolute top-4 right-4 opacity-10">
            <BookOpen size={100} />
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full text-purple-400">
            <Sparkles className="w-16 h-16 animate-spin mb-4 text-purple-500" />
            <p className="text-2xl font-bold animate-pulse">মজার গল্প লেখা হচ্ছে...</p>
          </div>
        ) : story ? (
          <div>
            <div className="flex justify-end mb-4">
                <button 
                    onClick={handleReadStory}
                    className="flex items-center gap-2 bg-purple-500 text-white px-4 py-2 rounded-full font-bold shadow-md hover:bg-purple-600 active:scale-95 transition-all"
                >
                    <Volume2 size={20} /> গল্পটি পড়ো
                </button>
            </div>
            <div className="prose prose-xl max-w-none">
                <p className="text-2xl md:text-3xl text-gray-800 leading-relaxed font-medium whitespace-pre-line font-serif">
                {story}
                </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 opacity-60">
            <span className="text-6xl mb-4 grayscale">📖</span>
            <p className="text-xl font-bold">এখানে তোমার গল্প দেখা যাবে</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryGenerator;
