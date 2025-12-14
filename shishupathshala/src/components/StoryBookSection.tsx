
import React, { useState, useEffect } from 'react';
import { Book, Play, Pause, ArrowLeft, Headphones, Lightbulb, X } from 'lucide-react';
import { playSound } from '../services/audioService';

interface Story {
  id: string;
  title: string;
  content: string;
  moral?: string;
  icon: string;
  color: string;
  category: 'short' | 'moral';
}

const StoryBookSection: React.FC = () => {
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [filter, setFilter] = useState<'all' | 'short' | 'moral'>('all');

  const stories: Story[] = [
    {
      id: '1',
      title: 'কাক ও কলসি',
      content: "এক যে ছিল কাক। তার খুব পিপাসা পেয়েছিল। সে এদিক-ওদিক পানি খুঁজে বেড়াল। কিন্তু কোথাও পানি পেল না।\n\nহঠাৎ সে একটি কলসি দেখতে পেল। কলসির তলায় অল্প একটু পানি ছিল। কাকের ঠোঁট সেই পানি পর্যন্ত পৌঁছাল না।\n\nকাক তখন বুদ্ধি করে কলসির ভেতরে পাথর ফেলতে লাগল। আস্তে আস্তে পানি উপরে উঠে এল। তখন কাক প্রাণ ভরে পানি পান করল এবং ডানা ঝাপটে উড়ে গেল।",
      moral: "ইচ্ছা থাকলে উপায় হয়।",
      icon: '🦅',
      color: 'bg-stone-200',
      category: 'short'
    },
    {
      id: '2',
      title: 'খরগোশ ও কচ্ছপ',
      content: "একদিন এক খরগোশ কচ্ছপকে বলল, 'চলো দৌড় প্রতিযোগিতা করি।' কচ্ছপ রাজি হলো।\n\nদৌড় শুরু হলো। খরগোশ এক লাফে অনেক দূর চলে গেল। সে ভাবল, 'কচ্ছপ তো খুব ধীর, আমি একটু ঘুমিয়ে নিই।'\n\nকিন্তু কচ্ছপ না থেমে চলতেই থাকল। খরগোশ যখন ঘুম থেকে উঠল, দেখল কচ্ছপ ফিনিশ লাইনে পৌঁছে গেছে।",
      moral: "অহংকার পতনের মূল। ধীরস্থির ব্যক্তিই জয়ী হয়।",
      icon: '🐢',
      color: 'bg-green-200',
      category: 'moral'
    },
    {
      id: '3',
      title: 'মিথ্যাবাদী রাখাল',
      content: "এক রাখাল মাঠে ভেড়া চরাত। সে একদিন মজা করার জন্য চিৎকার করে বলল, 'বাঘ এসেছে! বাঘ এসেছে!' গ্রামের লোকজন দৌড়ে এল, কিন্তু দেখল কোনো বাঘ নেই। রাখাল হাসতে লাগল।\n\nকয়েকদিন পর সত্যি সত্যি বাঘ এল। রাখাল চিৎকার করল, কিন্তু কেউ তাকে বাঁচাতে এল না। বাঘ রাখালকে খেয়ে ফেলল।",
      moral: "মিথ্যাবাদীকে কেউ বিশ্বাস করে না।",
      icon: '🐺',
      color: 'bg-red-200',
      category: 'moral'
    },
    {
      id: '4',
      title: 'সিংহ ও ইঁদুর',
      content: "এক সিংহ ঘুমাচ্ছিল। এক ইঁদুর তার গায়ের ওপর খেলা করছিল। সিংহের ঘুম ভেঙে গেল। সে ইঁদুরকে মেরে ফেলতে চাইল।\n\nইঁদুর বলল, 'মহারাজ, আমাকে ছেড়ে দিন। আমি আপনার উপকার করব।' সিংহ হেসে তাকে ছেড়ে দিল।\n\nএকদিন সিংহ শিকারির জালে আটকা পড়ল। ইঁদুর এসে জাল কেটে সিংহকে বাঁচাল।",
      moral: "ছোটরাও বড় উপকার করতে পারে।",
      icon: '🦁',
      color: 'bg-yellow-200',
      category: 'short'
    }
  ];

  useEffect(() => {
    if (!activeStory || !isPlaying) {
      window.speechSynthesis.cancel();
      return;
    }

    const textToRead = `${activeStory.title}। ${activeStory.content}। নীতিশিক্ষা: ${activeStory.moral || ''}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'bn-BD';
    utterance.rate = 0.85;
    
    utterance.onend = () => setIsPlaying(false);
    
    window.speechSynthesis.speak(utterance);

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [isPlaying, activeStory]);

  const togglePlay = () => {
    playSound('pop');
    setIsPlaying(!isPlaying);
  };

  const filteredStories = filter === 'all' ? stories : stories.filter(s => s.category === filter);

  if (activeStory) {
    return (
      <div className="fixed inset-0 z-50 bg-orange-50 flex flex-col overflow-hidden">
        {/* Reader Header */}
        <div className="bg-orange-200 p-4 shadow-md flex justify-between items-center z-10">
           <button onClick={() => { playSound('click'); setActiveStory(null); setIsPlaying(false);}} className="p-2 bg-white rounded-full shadow-sm hover:bg-orange-100">
              <ArrowLeft className="text-orange-700" />
           </button>
           <h2 className="text-2xl font-black text-orange-900">{activeStory.title}</h2>
           <button onClick={() => { playSound('click'); setActiveStory(null); setIsPlaying(false);}} className="p-2 bg-white rounded-full shadow-sm hover:bg-red-100">
              <X className="text-red-500" />
           </button>
        </div>

        {/* Reader Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 max-w-3xl mx-auto w-full">
            <div className="bg-white p-8 rounded-[3rem] shadow-xl border-8 border-orange-100 relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-bl-[100%] -mr-10 -mt-10 opacity-50"></div>
                
                <div className="text-center mb-8">
                    <span className="text-8xl drop-shadow-md inline-block animate-bounce-slow">{activeStory.icon}</span>
                </div>

                <div className="prose prose-xl max-w-none text-gray-800 font-serif leading-loose whitespace-pre-line text-2xl md:text-3xl">
                    {activeStory.content}
                </div>

                {activeStory.moral && (
                    <div className="mt-8 bg-green-50 border-l-8 border-green-500 p-6 rounded-r-2xl">
                        <div className="flex items-center gap-3 mb-2">
                            <Lightbulb className="text-green-600 fill-current" />
                            <h4 className="text-xl font-black text-green-800">নীতিশিক্ষা</h4>
                        </div>
                        <p className="text-2xl font-bold text-green-700">{activeStory.moral}</p>
                    </div>
                )}
            </div>
            <div className="h-24"></div> {/* Spacer for fab */}
        </div>

        {/* Audio Controls FAB */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
             <button 
                onClick={togglePlay}
                className={`flex items-center gap-3 px-8 py-4 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 border-4 border-white ${isPlaying ? 'bg-red-500' : 'bg-green-600'}`}
             >
                {isPlaying ? <Pause className="text-white fill-current w-8 h-8" /> : <Play className="text-white fill-current w-8 h-8" />}
                <span className="text-white font-black text-xl">{isPlaying ? 'থামাও' : 'গল্পটি শুনুন'}</span>
             </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-orange-200">
      {/* Header */}
      <div className="bg-orange-100 p-6 border-b-4 border-orange-200 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded-full border-2 border-orange-300">
                <Book className="text-orange-600" />
            </div>
            <h2 className="text-3xl font-black text-orange-800">গল্পের বই</h2>
         </div>
         <Headphones className="text-orange-400 w-8 h-8" />
      </div>

      {/* Filter Tabs */}
      <div className="flex p-4 gap-2 bg-orange-50 overflow-x-auto">
        {(['all', 'short', 'moral'] as const).map((f) => (
            <button
                key={f}
                onClick={() => { playSound('pop'); setFilter(f); }}
                className={`px-6 py-2 rounded-full font-bold text-lg border-2 transition-all ${
                    filter === f 
                    ? 'bg-orange-500 text-white border-orange-600' 
                    : 'bg-white text-orange-400 border-orange-200'
                }`}
            >
                {f === 'all' && 'সব'}
                {f === 'short' && 'ছোট গল্প'}
                {f === 'moral' && 'শিক্ষণীয়'}
            </button>
        ))}
      </div>

      {/* Book Shelf Grid */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#FDF8F0]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => (
                <button
                    key={story.id}
                    onClick={() => { playSound('pop'); setActiveStory(story); }}
                    className="group relative bg-white rounded-r-3xl rounded-l-md pl-4 pr-6 py-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-r-[12px] border-b-8 border-t-2 border-l-2 border-gray-200 flex flex-col items-start min-h-[200px]"
                >
                    {/* Spine Effect */}
                    <div className={`absolute top-0 bottom-0 left-0 w-6 rounded-l-md ${story.color} border-r-2 border-black/10`}></div>
                    
                    <div className="ml-4 w-full">
                        <div className="flex justify-between items-start mb-4">
                             <div className="text-5xl group-hover:scale-110 transition-transform">{story.icon}</div>
                             {story.category === 'moral' && <Lightbulb className="text-yellow-500 w-6 h-6" />}
                        </div>
                        <h3 className="text-2xl font-black text-gray-800 text-left leading-tight mb-2 group-hover:text-orange-600 transition-colors">
                            {story.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-auto text-gray-400 font-bold text-sm">
                            <Headphones size={16} />
                            <span>শুনুন</span>
                        </div>
                    </div>
                </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StoryBookSection;
