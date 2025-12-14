import React, { useState, useMemo } from 'react';
import { Volume2, Book, ArrowLeft, Star, Moon, Plus, Palette } from 'lucide-react';
import { playSound, speak } from '../services/audioService';

type SubSection = 'menu' | 'bangla' | 'english' | 'math' | 'islamic' | 'colors' | 'gk';

interface LearnSectionProps {
    language: 'bn' | 'en' | 'hi';
}

// --- Static Data ---
const vowels = [
    { char: 'অ', speak: 'সরে অ' },
    { char: 'আ', speak: 'সরে আ' },
    { char: 'ই', speak: 'হ্রস্ব ই' },
    { char: 'ঈ', speak: 'দীর্ঘ ঈ' },
    { char: 'উ', speak: 'হ্রস্ব উ' },
    { char: 'ঊ', speak: 'দীর্ঘ ঊ' },
    { char: 'ঋ', speak: 'রি' },
    { char: 'এ', speak: 'এ' },
    { char: 'ঐ', speak: 'ওই' },
    { char: 'ও', speak: 'ও' },
    { char: 'ঔ', speak: 'ওউ' }
];

const consonants = ['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', 'ছ', 'জ', 'ঝ', 'ঞ', 'ট', 'ঠ', 'ড', 'ঢ', 'ণ', 'ত', 'থ', 'দ', 'ধ', 'ন', 'প', 'ফ', 'ব', 'ভ', 'ম', 'য', 'র', 'ল', 'শ', 'ষ', 'স', 'হ', 'ড়', 'ঢ়', 'য়', 'ৎ', 'ং', 'ঃ', 'ঁ'];

const banglaWords = [
    { word: "আম", emoji: "🥭" }, { word: "বল", emoji: "⚽" }, { word: "মাছ", emoji: "🐟" },
    { word: "বই", emoji: "📖" }, { word: "কলম", emoji: "🖊️" }, { word: "ঘর", emoji: "🏠" },
    { word: "গাছ", emoji: "🌳" }, { word: "ফুল", emoji: "🌺" }, { word: "পানি", emoji: "💧" },
    { word: "পাখি", emoji: "🦜" }
];

const englishWords = [
    { word: "Apple", emoji: "🍎" }, { word: "Ball", emoji: "⚽" }, { word: "Cat", emoji: "🐱" },
    { word: "Dog", emoji: "🐶" }, { word: "Elephant", emoji: "🐘" }, { word: "Fish", emoji: "🐟" },
    { word: "Grapes", emoji: "🍇" }, { word: "Ice Cream", emoji: "🍦" }, { word: "Kite", emoji: "🪁" },
    { word: "Lion", emoji: "🦁" }
];

const letters = Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
const numbers = Array.from({length: 10}, (_, i) => i + 1);

const colors = [
    { name: 'লাল (Red)', hex: '#EF4444', text: 'text-red-600', border: 'border-red-600', bg: 'bg-red-100' },
    { name: 'সবুজ (Green)', hex: '#10B981', text: 'text-emerald-600', border: 'border-emerald-600', bg: 'bg-emerald-100' },
    { name: 'নীল (Blue)', hex: '#3B82F6', text: 'text-blue-600', border: 'border-blue-600', bg: 'bg-blue-100' },
    { name: 'হলুদ (Yellow)', hex: '#FACC15', text: 'text-yellow-600', border: 'border-yellow-600', bg: 'bg-yellow-100' },
    { name: 'কমলা (Orange)', hex: '#F97316', text: 'text-orange-600', border: 'border-orange-600', bg: 'bg-orange-100' },
    { name: 'বেগুনি (Purple)', hex: '#8B5CF6', text: 'text-purple-600', border: 'border-purple-600', bg: 'bg-purple-100' },
    { name: 'কালো (Black)', hex: '#000000', text: 'text-gray-800', border: 'border-gray-800', bg: 'bg-gray-200' },
    { name: 'সাদা (White)', hex: '#FFFFFF', text: 'text-gray-600', border: 'border-gray-300', bg: 'bg-white' },
];

const animals = [
    { name: 'সিংহ', en: 'Lion', emoji: '🦁' }, { name: 'বাঘ', en: 'Tiger', emoji: '🐯' },
    { name: 'হাতি', en: 'Elephant', emoji: '🐘' }, { name: 'বানর', en: 'Monkey', emoji: '🐵' },
    { name: 'গরু', en: 'Cow', emoji: '🐮' }, { name: 'বিড়াল', en: 'Cat', emoji: '🐱' },
    { name: 'ঘোড়া', en: 'Horse', emoji: '🐴' }, { name: 'হাঁস', en: 'Duck', emoji: '🦆' },
];

const fruits = [
    { name: 'আম', en: 'Mango', emoji: '🥭' }, { name: 'কাঁঠাল', en: 'Jackfruit', emoji: '🍈' },
    { name: 'কলা', en: 'Banana', emoji: '🍌' }, { name: 'আপেল', en: 'Apple', emoji: '🍎' },
    { name: 'আঙ্গুর', en: 'Grapes', emoji: '🍇' }, { name: 'তরমুজ', en: 'Watermelon', emoji: '🍉' },
    { name: 'লিচু', en: 'Litchi', emoji: '🍒' }, { name: 'পেঁপে', en: 'Papaya', emoji: '🥔' },
];

const vehicles = [
    { name: 'গাড়ি', en: 'Car', emoji: '🚗' }, { name: 'বাস', en: 'Bus', emoji: '🚌' },
    { name: 'ট্রেন', en: 'Train', emoji: '🚂' }, { name: 'বিমান', en: 'Airplane', emoji: '✈️' },
    { name: 'সাইকেল', en: 'Bicycle', emoji: '🚲' }, { name: 'নৌকা', en: 'Boat', emoji: '🛶' },
    { name: 'রকেট', en: 'Rocket', emoji: '🚀' },
];

const duas = [
    { title: 'খাওয়ার শুরুতে', arabic: 'بِسْمِ اللَّهِ', bangla: 'বিসমিল্লাহ', meaning: 'আল্লাহর নামে শুরু করছি' },
    { title: 'ঘুমানোর দোয়া', arabic: 'اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا', bangla: 'আল্লাহুম্মা বিসমিকা আমুতু ওয়া আহ্ইয়া', meaning: 'হে আল্লাহ! আপনার নামেই আমি মারা যাই এবং জীবিত হই' },
    { title: 'ধন্যবাদ জানানো', arabic: 'الْحَمْدُ لِلَّهِ', bangla: 'আলহামদুলিল্লাহ', meaning: 'সকল প্রশংসা আল্লাহর জন্য' },
    { title: 'জ্ঞানের দোয়া', arabic: 'رَبِّ زِدْنِي عِلْمًا', bangla: 'রাব্বি জিদনি ইলমা', meaning: 'হে প্রভু! আমাকে জ্ঞান দান করুন' },
];

const LearnSection: React.FC<LearnSectionProps> = ({ language }) => {
  const [activeSection, setActiveSection] = useState<SubSection>('menu');

  const t = useMemo(() => {
    const titles = {
        bn: {
            menu: 'এসো শিখি',
            bangla: 'বাংলা শিখি',
            english: 'English',
            math: 'গণিত',
            colors: 'রং চিনি',
            gk: 'শব্দ ভান্ডার',
            islamic: 'ইসলামিক',
        },
        en: {
            menu: "Let's Learn",
            bangla: 'Learn Bangla',
            english: 'English',
            math: 'Math',
            colors: 'Colors',
            gk: 'Vocabulary',
            islamic: 'Islamic',
        },
        hi: {
            menu: 'आइए सीखें',
            bangla: 'बांग्ला सीखें',
            english: 'English',
            math: 'गणित',
            colors: 'रंग',
            gk: 'शब्दावली',
            islamic: 'इस्लामिक',
        }
    };
    return titles[language];
  }, [language]);

  const renderMenu = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-scale-in pb-10">
      <MenuCard title={t.bangla} icon="অ" color="bg-pink-400" borderColor="border-pink-600" onClick={() => { playSound('pop'); setActiveSection('bangla'); }} />
      <MenuCard title={t.english} icon="ABC" color="bg-blue-400" borderColor="border-blue-600" onClick={() => { playSound('pop'); setActiveSection('english'); }} />
      <MenuCard title={t.math} icon="১২৩" color="bg-yellow-400" borderColor="border-yellow-600" onClick={() => { playSound('pop'); setActiveSection('math'); }} />
      <MenuCard title={t.colors} icon="🎨" color="bg-purple-400" borderColor="border-purple-600" onClick={() => { playSound('pop'); setActiveSection('colors'); }} />
      <MenuCard title={t.gk} icon="🌍" color="bg-orange-400" borderColor="border-orange-600" onClick={() => { playSound('pop'); setActiveSection('gk'); }} />
      <MenuCard title={t.islamic} icon="🕌" color="bg-emerald-500" borderColor="border-emerald-700" onClick={() => { playSound('pop'); setActiveSection('islamic'); }} />
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-green-200 gpu-accelerated">
      <div className="bg-green-100 p-6 border-b-4 border-green-200 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4">
            {activeSection !== 'menu' && (
                <button 
                    onClick={() => { playSound('click'); setActiveSection('menu'); }}
                    className="bg-white p-3 rounded-full border-4 border-green-300 hover:bg-green-50 active:scale-95 transition-transform shadow-md"
                >
                    <ArrowLeft className="text-green-600 w-6 h-6" strokeWidth={3} />
                </button>
            )}
            <h2 className="text-3xl md:text-4xl font-black text-green-800 truncate tracking-tight drop-shadow-sm">
                {activeSection === 'menu' && t.menu}
                {activeSection === 'bangla' && t.bangla}
                {activeSection === 'english' && t.english}
                {activeSection === 'math' && t.math}
                {activeSection === 'islamic' && t.islamic}
                {activeSection === 'colors' && t.colors}
                {activeSection === 'gk' && t.gk}
            </h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#F9FFF9]">
        {activeSection === 'menu' && renderMenu()}
        {activeSection === 'bangla' && <BanglaContent />}
        {activeSection === 'english' && <EnglishContent />}
        {activeSection === 'math' && <MathContent />}
        {activeSection === 'islamic' && <IslamicContent />}
        {activeSection === 'colors' && <ColorContent />}
        {activeSection === 'gk' && <GKContent />}
      </div>
    </div>
  );
};

// --- Memoized Components ---

const MenuCard = React.memo(({title, icon, color, borderColor, onClick}: {title: string, icon: string, color: string, borderColor: string, onClick: () => void}) => (
    <button 
        onClick={onClick}
        className={`w-full ${color} p-6 md:p-8 rounded-[3rem] border-b-[10px] ${borderColor} active:border-b-0 active:translate-y-2 transition-all flex flex-col items-center justify-center gap-4 shadow-xl hover:brightness-110 group touch-manipulation transform-gpu hover:scale-[1.02]`}
    >
        <div className="bg-white/30 w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform duration-300 border-4 border-white/20">
            <span className="text-5xl md:text-6xl font-black text-white drop-shadow-md group-hover:animate-wiggle">{icon}</span>
        </div>
        <h3 className="text-3xl md:text-4xl font-black text-white drop-shadow-sm tracking-wide">{title}</h3>
    </button>
));

const CharCard = React.memo(({char, spokenText, lang, color, borderColor, textColor}: {char: string, spokenText?: string, lang: 'bn-BD' | 'en-US', color: string, borderColor: string, textColor: string}) => {
    const [isAnimating, setIsAnimating] = useState(false);
    const handleClick = () => {
        setIsAnimating(true);
        playSound('boing');
        speak(spokenText || char, lang);
        setTimeout(() => setIsAnimating(false), 800);
    };
    return (
        <button 
            onClick={handleClick}
            className={`aspect-square ${color} rounded-[2rem] border-b-[6px] ${borderColor} flex items-center justify-center text-5xl md:text-6xl font-black ${textColor} shadow-md transition-all relative overflow-hidden group active:scale-95 touch-manipulation transform-gpu hover:scale-105 active:border-b-0 active:translate-y-1 ${isAnimating ? 'animate-rubber border-b-0' : ''}`}
        >
            <Volume2 size={20} className="absolute top-3 right-3 opacity-30" />
            {char}
            {isAnimating && <div className="absolute inset-0 bg-white/30 animate-pulse rounded-[2rem]"></div>}
        </button>
    );
});

const WordCard = React.memo(({word, emoji, lang = 'bn-BD'}: {word: string, emoji: string, lang?: 'bn-BD' | 'en-US'}) => {
    const [animate, setAnimate] = useState(false);
    const handleClick = () => {
        setAnimate(true);
        playSound('cartoon');
        speak(word, lang);
        setTimeout(() => setAnimate(false), 500);
    };
    return (
        <button 
            onClick={handleClick}
            className={`bg-white px-4 py-8 rounded-[2rem] border-b-[6px] border-gray-200 shadow-sm flex flex-col items-center gap-3 hover:bg-gray-50 transition-colors active:scale-95 active:border-b-0 active:translate-y-1 h-full justify-center touch-manipulation transform-gpu ${animate ? 'animate-wiggle bg-yellow-50 border-yellow-200' : ''}`}
        >
            <span className="text-6xl mb-1 block drop-shadow-sm">{emoji}</span>
            <span className="text-2xl font-black text-gray-700 tracking-wide">{word}</span>
        </button>
    );
});

// --- Content Components ---

const BanglaContent = () => (
    <div className="space-y-10 animate-fade-in-up pb-10">
        <SectionHeader title="স্বরবর্ণ" icon={<Star className="text-yellow-400 fill-yellow-400 w-8 h-8" />} />
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 md:gap-6">
            {vowels.map(v => <CharCard key={v.char} char={v.char} spokenText={v.speak} lang='bn-BD' color="bg-pink-100" borderColor="border-pink-300" textColor="text-pink-600" />)}
        </div>
        <SectionHeader title="ব্যঞ্জনবর্ণ" icon={<Star className="text-blue-400 fill-blue-400 w-8 h-8" />} />
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 md:gap-6">
            {consonants.map(char => <CharCard key={char} char={char} lang='bn-BD' color="bg-blue-100" borderColor="border-blue-300" textColor="text-blue-600" />)}
        </div>
        <div className="bg-orange-100 p-8 rounded-[3rem] border-b-8 border-orange-200 mt-8 shadow-sm">
            <h4 className="text-2xl font-black text-orange-800 mb-6 flex items-center gap-2"><Book className="w-6 h-6"/> নতুন শব্দ শিখি:</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {banglaWords.map((w, i) => <WordCard key={i} {...w} />)}
            </div>
        </div>
    </div>
);

const EnglishContent = () => (
    <div className="space-y-10 animate-fade-in-up pb-10">
         <SectionHeader title="Alphabet (A-Z)" icon={<Book className="text-blue-500 fill-blue-500 w-8 h-8" />} />
         <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 md:gap-6">
            {letters.map(char => <CharCard key={char} char={char} lang='en-US' color="bg-indigo-100" borderColor="border-indigo-300" textColor="text-indigo-600" />)}
        </div>
        <div className="bg-purple-100 p-8 rounded-[3rem] border-b-8 border-purple-200 mt-8 shadow-sm">
            <h4 className="text-2xl font-black text-purple-800 mb-6 flex items-center gap-2"><Book className="w-6 h-6"/> Vocabulary:</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {englishWords.map((w, i) => <WordCard key={i} {...w} lang="en-US" />)}
            </div>
        </div>
    </div>
);

const MathContent = () => {
    const convertToBangla = (num: number) => {
        const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
        return num.toString().split('').map(d => banglaDigits[parseInt(d)]).join('');
    };
    return (
        <div className="space-y-10 animate-fade-in-up pb-10">
             <SectionHeader title="সংখ্যা গণনা (১-১০)" icon={<Star className="text-yellow-500 fill-yellow-500 w-8 h-8" />} />
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                {numbers.map(num => (
                    <NumberCard key={num} num={num} label={convertToBangla(num)} />
                ))}
             </div>
             <div className="bg-sky-50 p-8 rounded-[3rem] border-b-8 border-sky-100 mt-8 shadow-sm">
                 <SectionHeader title="যোগ শিখি (Addition)" icon={<Plus className="text-sky-500 w-8 h-8" />} />
                 <div className="flex flex-wrap gap-4 justify-center">
                     <button onClick={() => { playSound('success'); speak('এক যোগ এক সমান দুই', 'bn-BD'); }} className="bg-white p-6 rounded-[2rem] shadow-lg border-b-4 border-sky-200 flex items-center gap-4 hover:scale-105 transition-transform touch-manipulation transform-gpu">
                         <div className="flex flex-col items-center"><span className="text-4xl animate-bounce">🍎</span><span className="font-black text-gray-500 text-xl">১</span></div>
                         <Plus className="text-sky-400 w-8 h-8" strokeWidth={3} />
                         <div className="flex flex-col items-center"><span className="text-4xl animate-bounce delay-100">🍎</span><span className="font-black text-gray-500 text-xl">১</span></div>
                         <span className="text-3xl font-black text-sky-400">=</span>
                         <div className="flex flex-col items-center"><span className="text-4xl animate-bounce delay-200">🍎🍎</span><span className="font-black text-sky-600 text-3xl">২</span></div>
                     </button>
                 </div>
             </div>
        </div>
    );
};

const NumberCard = React.memo(({num, label}: {num: number, label: string}) => {
    const [active, setActive] = useState(false);
    const handleClick = () => {
        setActive(true);
        playSound('cartoon');
        speak(label, 'bn-BD');
        setTimeout(() => setActive(false), num * 100 + 500);
    };
    return (
        <button 
            onClick={handleClick}
            className="aspect-square bg-yellow-100 rounded-[2.5rem] border-b-[8px] border-yellow-300 flex flex-col items-center justify-center hover:bg-yellow-200 active:scale-95 transition-all shadow-md relative overflow-hidden touch-manipulation transform-gpu active:border-b-0 active:translate-y-2"
        >
            <span className={`text-6xl font-black text-yellow-700 mb-2 transition-transform drop-shadow-sm ${active ? 'scale-125' : ''}`}>{label}</span>
            <div className="flex flex-wrap justify-center gap-1.5 px-4">
                    {Array.from({length: num}).map((_, i) => (
                        <div key={i} className={`w-3 h-3 rounded-full bg-yellow-500 transition-all duration-300 ${active ? 'scale-150 bg-orange-500' : ''}`} style={{ transitionDelay: active ? `${i * 100}ms` : '0ms' }}></div>
                    ))}
            </div>
        </button>
    );
});

const ColorContent = () => (
    <div className="space-y-8 animate-fade-in-up pb-10">
        <SectionHeader title="রং পরিচিতি" icon={<Palette className="text-purple-500 w-8 h-8" />} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {colors.map((c, i) => (
                <button
                    key={i}
                    onClick={() => { playSound('cartoon'); speak(c.name, 'bn-BD'); }}
                    className={`${c.bg} p-6 rounded-[2.5rem] border-b-[8px] ${c.border} flex flex-col items-center gap-4 active:scale-95 transition-all shadow-lg group hover:animate-rubber touch-manipulation transform-gpu active:border-b-0 active:translate-y-2`}
                >
                    <div className="w-24 h-24 rounded-full border-[6px] border-white shadow-md group-hover:scale-110 transition-transform" style={{ backgroundColor: c.hex }}></div>
                    <span className={`font-black text-xl ${c.text} text-center`}>{c.name}</span>
                </button>
            ))}
        </div>
    </div>
);

const GKContent = () => {
    const [tab, setTab] = useState<'animals' | 'fruits' | 'vehicles'>('animals');
    const data = tab === 'animals' ? animals : tab === 'fruits' ? fruits : vehicles;
    return (
        <div className="space-y-8 animate-fade-in-up pb-10">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
                {(['animals', 'fruits', 'vehicles'] as const).map(t => (
                    <button key={t} onClick={() => { playSound('click'); setTab(t); }} className={`flex-1 min-w-[120px] py-4 rounded-2xl font-black text-lg border-b-4 touch-manipulation transition-all active:scale-95 ${tab === t ? 'bg-orange-500 text-white border-orange-700 shadow-md' : 'bg-white text-gray-400 border-gray-200'}`}>
                        {t === 'animals' ? '🦁 প্রাণী' : t === 'fruits' ? '🍎 ফল' : '🚗 যানবাহন'}
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                {data.map((item, i) => (
                    <button 
                        key={i}
                        onClick={() => { playSound('boing'); speak(item.name, 'bn-BD'); }}
                        className="bg-white p-6 rounded-[2.5rem] shadow-lg border-b-[8px] border-gray-100 hover:-translate-y-2 hover:border-gray-200 transition-all flex flex-col items-center gap-4 group hover:animate-rubber touch-manipulation transform-gpu active:border-b-0 active:translate-y-1"
                    >
                        <span className="text-7xl group-hover:scale-125 transition-transform drop-shadow-md">{item.emoji}</span>
                        <div className="text-center">
                            <h3 className="text-2xl font-black text-gray-800">{item.name}</h3>
                            <p className="text-gray-400 font-bold text-lg">{item.en}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

const IslamicContent = () => (
    <div className="space-y-6 animate-fade-in-up pb-10">
        {duas.map((dua, i) => (
            <button 
                key={i} 
                onClick={() => { playSound('pop'); speak(dua.bangla, 'bn-BD'); }}
                className="w-full text-left bg-emerald-50 rounded-[2.5rem] p-8 border-b-[8px] border-emerald-200 shadow-md relative overflow-hidden active:scale-[0.99] transition-transform hover:bg-emerald-100 hover:shadow-lg touch-manipulation transform-gpu active:border-b-0 active:translate-y-2"
            >
                <Moon className="absolute -right-6 -top-6 text-emerald-100 w-32 h-32 rotate-12" />
                <h3 className="text-2xl font-black text-emerald-800 mb-3 flex items-center gap-2">
                    <Star size={24} className="fill-emerald-500 text-emerald-500" />
                    {dua.title}
                </h3>
                <p className="text-3xl font-serif text-emerald-900 mb-3 font-medium">{dua.arabic}</p>
                <p className="text-xl font-black text-emerald-700">{dua.bangla}</p>
                <p className="text-emerald-600 italic font-bold mt-1">"{dua.meaning}"</p>
            </button>
        ))}
    </div>
);

const SectionHeader: React.FC<{title: string, icon: React.ReactNode}> = ({ title, icon }) => (
    <div className="flex items-center gap-3 mb-4 bg-white/50 w-fit px-4 py-2 rounded-full backdrop-blur-sm border-2 border-white/50 shadow-sm">
        {icon}
        <h3 className="text-3xl font-black text-gray-700 tracking-tight">{title}</h3>
    </div>
);

export default LearnSection;