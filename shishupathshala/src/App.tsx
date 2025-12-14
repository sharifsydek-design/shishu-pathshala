import React, { useState, useEffect, useMemo } from 'react';
import { Calculator, BookOpen, Brain, MessageCircle, Palette, ChevronLeft, Sun, Cloud, Star, Calendar, TrendingUp, GraduationCap, School, Film, Gamepad2, Music, Library, Settings, Bell, User } from 'lucide-react';
import MathGame from './components/MathGame';
import StoryGenerator from './components/StoryGenerator';
import QuizArena from './components/QuizArena';
import AIChat from './components/AIChat';
import DrawingPad from './components/DrawingPad';
import LearnSection from './components/LearnSection';
import VideoSection from './components/VideoSection';
import GameZone from './components/GameZone';
import RhymesSection from './components/RhymesSection';
import StoryBookSection from './components/StoryBookSection';
import SchoolSection from './components/SchoolSection';
import SettingsSection from './components/SettingsSection';
import NotificationPanel from './components/NotificationPanel';
import ProfileSection from './components/ProfileSection';
import { View, AppSettings, UserProfile } from './types';
import { playSound, speak, initAudio } from './services/audioService';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-sky-400 dark:bg-slate-900 flex flex-col items-center justify-center overflow-hidden transition-colors duration-500">
      <div className="absolute top-10 left-10 animate-float opacity-80">
        <Cloud size={100} className="text-white fill-white" />
      </div>
      <div className="absolute top-40 right-10 animate-float delay-700 opacity-60">
        <Cloud size={80} className="text-white fill-white" />
      </div>
      <div className="absolute top-10 right-1/2 translate-x-1/2 animate-spin-slow text-yellow-300">
        <Sun size={150} className="fill-yellow-300" />
      </div>
      <div className="z-10 text-center animate-scale-in">
        <div className="text-9xl mb-8 animate-bounce">🦁</div>
        <h1 className="text-7xl font-black text-white drop-shadow-[0_5px_5px_rgba(0,0,0,0.2)] tracking-wider mb-4 font-sans">
          শৈশব পাঠশালা
        </h1>
        <p className="text-3xl text-sky-900 dark:text-sky-200 font-bold bg-white/40 dark:bg-black/30 px-8 py-3 rounded-full inline-block backdrop-blur-md shadow-lg border-2 border-white/50">
          মজা করে শিখি, হেসে খেলে বড় হই! 🎈
        </p>
      </div>
      <div className="absolute bottom-0 w-full h-40 bg-green-400 dark:bg-green-800 rounded-t-[100%] scale-110 border-t-8 border-green-500 dark:border-green-700"></div>
    </div>
  );
};

// Translation Dictionary (Moved outside to avoid recreation)
const translations = {
    bn: {
        appName: 'শৈশব পাঠশালা',
        school: 'স্কুল',
        learn: 'শিখি',
        storybooks: 'গল্পের বই',
        videos: 'ভিডিও',
        rhymes: 'ছড়া',
        games: 'গেমস',
        math: 'গণিত',
        createStory: 'গল্প বানাই',
        quiz: 'কুইজ',
        paint: 'আঁকা',
        aiFriend: 'এআই বন্ধু',
        play: 'প্লে',
        nursery: 'নার্সারি',
        kg: 'কে.জি',
        class1: '১ম',
        class2: '২য়',
        class3: '৩য়',
        class4: '৪র্থ',
        class5: '৫ম',
        hello: 'হ্যালো',
        funToday: 'আজ আমরা অনেক মজা করব!',
        progress: 'অগ্রগতি',
        goodJob: 'সাবাশ! চালিয়ে যাও! 🌟',
        selectClass: 'তোমার ক্লাস বেছে নাও',
        todayLessons: 'আজকের পাঠ ও খেলা',
    },
    en: {
        appName: 'Kids Academy',
        school: 'School',
        learn: 'Learn',
        storybooks: 'Storybooks',
        videos: 'Videos',
        rhymes: 'Rhymes',
        games: 'Games',
        math: 'Math',
        createStory: 'Create Story',
        quiz: 'Quiz',
        paint: 'Paint',
        aiFriend: 'AI Friend',
        play: 'Play',
        nursery: 'Nursery',
        kg: 'KG',
        class1: '1st',
        class2: '2nd',
        class3: '3rd',
        class4: '4th',
        class5: '5th',
        hello: 'Hello',
        funToday: "Let's have fun today!",
        progress: 'Progress',
        goodJob: 'Great job! Keep going! 🌟',
        selectClass: 'Select Your Class',
        todayLessons: "Today's Lessons & Games",
    },
    hi: {
        appName: 'किड्स अकादमी',
        school: 'स्कूल',
        learn: 'सीखें',
        storybooks: 'कहानियाँ',
        videos: 'वीडियो',
        rhymes: 'कविताएँ',
        games: 'खेल',
        math: 'गणित',
        createStory: 'कहानी बनाएँ',
        quiz: 'क्विज़',
        paint: 'चित्रकारी',
        aiFriend: 'एआई दोस्त',
        play: 'प्ले',
        nursery: 'नर्सरी',
        kg: 'के.जी',
        class1: '१ली',
        class2: '२री',
        class3: '३री',
        class4: '४थी',
        class5: '५वीं',
        hello: 'नमस्ते',
        funToday: 'आज हम बहुत मज़े करेंगे!',
        progress: 'प्रगति',
        goodJob: 'शाबाश! लगे रहो! 🌟',
        selectClass: 'अपनी कक्षा चुनें',
        todayLessons: 'आज के पाठ और खेल',
    }
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [showSplash, setShowSplash] = useState(true);
  const [userClass, setUserClass] = useState('KG');
  const [showNotifications, setShowNotifications] = useState(false);
  
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : {
      name: 'ছোট্ট বন্ধু',
      avatar: '🦁',
      age: 5,
      level: 'Beginner'
    };
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('appSettings');
    return saved ? JSON.parse(saved) : {
      soundEnabled: true,
      theme: 'light',
      language: 'bn',
      childMode: false,
      eyeProtection: false
    };
  });

  useEffect(() => {
    const handleInteraction = () => {
        initAudio();
        window.removeEventListener('click', handleInteraction);
        window.removeEventListener('touchstart', handleInteraction);
    };
    
    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3500);
    return () => {
        clearTimeout(timer);
        window.removeEventListener('click', handleInteraction);
        window.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  const updateSettings = (key: keyof AppSettings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    playSound('click');
  };

  const handleNavClick = (view: View) => {
      playSound('pop');
      setCurrentView(view);
  };

  const txt = translations[settings.language];

  const renderContent = () => {
    switch (currentView) {
      case 'profile': return <ProfileSection profile={userProfile} updateProfile={setUserProfile} goBack={() => handleNavClick('home')} />;
      case 'learn': return <LearnSection language={settings.language} />; 
      case 'school': return <SchoolSection userClass={userClass} />;
      case 'video': return <VideoSection />;
      case 'games': return <GameZone />;
      case 'rhymes': return <RhymesSection />; 
      case 'storybooks': return <StoryBookSection />;
      case 'math': return <MathGame />;
      case 'story': return <StoryGenerator />;
      case 'quiz': return <QuizArena />;
      case 'chat': return <AIChat />;
      case 'drawing': return <DrawingPad />;
      case 'settings': return <SettingsSection settings={settings} updateSettings={updateSettings} />;
      default: return <HomeMenu setView={setCurrentView} userClass={userClass} setUserClass={setUserClass} settings={settings} userProfile={userProfile} txt={txt} />;
    }
  };

  const bgColor = {
    home: 'bg-[#87CEEB] dark:bg-slate-900',
    learn: 'bg-[#C1F4C5] dark:bg-emerald-950',
    school: 'bg-[#E0F7FA] dark:bg-cyan-950',
    video: 'bg-[#FFEBEE] dark:bg-red-950',
    games: 'bg-[#E8EAF6] dark:bg-indigo-950',
    rhymes: 'bg-[#F3E5F5] dark:bg-purple-950',
    storybooks: 'bg-[#FFF3E0] dark:bg-orange-950',
    math: 'bg-[#FFF9C4] dark:bg-yellow-950',
    story: 'bg-[#F3E5F5] dark:bg-fuchsia-950',
    quiz: 'bg-[#E3F2FD] dark:bg-blue-950',
    chat: 'bg-[#E0F2F1] dark:bg-teal-950',
    drawing: 'bg-[#FCE4EC] dark:bg-pink-950',
    settings: 'bg-gray-100 dark:bg-gray-900',
    profile: 'bg-indigo-50 dark:bg-slate-900'
  }[currentView];

  if (showSplash) return <SplashScreen />;

  return (
    <div className={`min-h-screen ${bgColor} transition-colors duration-500 font-sans pb-10 relative gpu-accelerated bg-[radial-gradient(#00000008_2px,transparent_2px)] dark:bg-[radial-gradient(#ffffff08_2px,transparent_2px)] [background-size:24px_24px]`}>
      {settings.eyeProtection && (
        <div className="fixed inset-0 z-[9999] pointer-events-none bg-amber-500/20 mix-blend-multiply backdrop-sepia-[.3] transition-opacity duration-500"></div>
      )}
      <nav className="p-4 relative z-50">
        <div className="max-w-6xl mx-auto bg-white/95 dark:bg-slate-800/90 backdrop-blur-xl rounded-[2rem] shadow-[0_8px_0_rgba(0,0,0,0.1)] p-3 border-4 border-white dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4 pl-2">
                {currentView !== 'home' ? (
                    <button onClick={() => handleNavClick('home')} className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-2xl shadow-[0_4px_0_#991b1b] active:shadow-none active:translate-y-1 transition-all">
                        <ChevronLeft className="w-8 h-8" strokeWidth={4} />
                    </button>
                ) : (
                   <div className="bg-yellow-400 p-2 rounded-2xl border-4 border-yellow-200 shadow-md">
                     <Sun className="w-8 h-8 text-white fill-orange-400 animate-spin-slow" />
                   </div>
                )}
                <h1 className="text-3xl md:text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight select-none hidden sm:block drop-shadow-sm">
                    {txt.appName}
                </h1>
            </div>
             <div className="flex items-center gap-2 md:gap-4 pr-2">
                 <button onClick={() => handleNavClick('profile')} className="flex items-center gap-2 bg-indigo-100 dark:bg-slate-700 pl-1.5 pr-4 py-1.5 rounded-full border-2 border-indigo-200 dark:border-slate-500 hover:bg-indigo-200 dark:hover:bg-slate-600 transition-colors shadow-sm active:scale-95">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-2xl shadow-sm border border-indigo-200">{userProfile.avatar}</div>
                    <span className="font-black text-indigo-800 dark:text-indigo-300 hidden sm:block truncate max-w-[120px] text-base">{userProfile.name}</span>
                 </button>
                 <div className="relative">
                     <button onClick={() => { playSound('click'); setShowNotifications(!showNotifications); }} className="p-3 bg-white dark:bg-slate-700 rounded-2xl hover:bg-gray-50 dark:hover:bg-slate-600 border-2 border-gray-200 dark:border-slate-500 text-gray-600 dark:text-gray-300 transition-colors shadow-sm active:translate-y-0.5">
                        <Bell size={26} strokeWidth={2.5} />
                     </button>
                     <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-4 border-white dark:border-slate-800 animate-bounce"></span>
                     {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} onOpenSettings={() => { setShowNotifications(false); handleNavClick('settings'); }} />}
                 </div>
                 <button onClick={() => handleNavClick('settings')} className="p-3 bg-gray-100 dark:bg-slate-700 rounded-2xl hover:bg-gray-200 dark:hover:bg-slate-600 border-2 border-gray-300 dark:border-slate-500 text-gray-700 dark:text-gray-300 transition-colors hidden sm:block shadow-sm active:translate-y-0.5">
                    <Settings size={26} strokeWidth={2.5} />
                 </button>
             </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto p-4 md:p-6 mt-2">
        {renderContent()}
      </main>
    </div>
  );
};

interface HomeMenuProps {
    setView: (v: View) => void;
    userClass: string;
    setUserClass: (c: string) => void;
    settings: AppSettings;
    userProfile: UserProfile;
    txt: any;
}

const HomeMenu: React.FC<HomeMenuProps> = ({ setView, userClass, setUserClass, settings, userProfile, txt }) => {
  // Memoize modules list to prevent recreation on every render
  const modules = useMemo(() => [
    { id: 'school', title: txt.school, mascot: '🏫', color: 'bg-cyan-400 dark:bg-cyan-700', border: 'border-cyan-600 dark:border-cyan-900', icon: <GraduationCap size={40} /> },
    { id: 'learn', title: txt.learn, mascot: '📚', color: 'bg-green-400 dark:bg-green-700', border: 'border-green-600 dark:border-green-900', icon: <School size={40} /> },
    { id: 'storybooks', title: txt.storybooks, mascot: '📖', color: 'bg-orange-400 dark:bg-orange-700', border: 'border-orange-600 dark:border-orange-900', icon: <Library size={40} /> },
    { id: 'video', title: txt.videos, mascot: '🎬', color: 'bg-red-400 dark:bg-red-700', border: 'border-red-600 dark:border-red-900', icon: <Film size={40} /> },
    { id: 'rhymes', title: txt.rhymes, mascot: '🦜', color: 'bg-sky-400 dark:bg-sky-700', border: 'border-sky-600 dark:border-sky-900', icon: <Music size={40} /> },
    { id: 'games', title: txt.games, mascot: '🎮', color: 'bg-indigo-400 dark:bg-indigo-700', border: 'border-indigo-600 dark:border-indigo-900', icon: <Gamepad2 size={40} /> },
    { id: 'math', title: txt.math, mascot: '🦁', color: 'bg-yellow-400 dark:bg-yellow-700', border: 'border-yellow-600 dark:border-yellow-900', icon: <Calculator size={40} /> },
    { id: 'story', title: txt.createStory, mascot: '🦉', color: 'bg-purple-400 dark:bg-purple-700', border: 'border-purple-600 dark:border-purple-900', icon: <BookOpen size={40} /> },
    { id: 'quiz', title: txt.quiz, mascot: '🦊', color: 'bg-blue-400 dark:bg-blue-700', border: 'border-blue-600 dark:border-blue-900', icon: <Brain size={40} /> },
    { id: 'drawing', title: txt.paint, mascot: '🎨', color: 'bg-pink-400 dark:bg-pink-700', border: 'border-pink-600 dark:border-pink-900', icon: <Palette size={40} /> },
    { id: 'chat', title: txt.aiFriend, mascot: '🤖', color: 'bg-teal-400 dark:bg-teal-700', border: 'border-teal-600 dark:border-teal-900', icon: <MessageCircle size={40} /> },
  ], [txt]);

  const classes = useMemo(() => [
    { id: 'Play', icon: '🧸', label: txt.play },
    { id: 'Nursery', icon: '🌱', label: txt.nursery },
    { id: 'KG', icon: '🪁', label: txt.kg },
    { id: 'Class 1', icon: '📘', label: txt.class1 },
    { id: 'Class 2', icon: '✏️', label: txt.class2 },
    { id: 'Class 3', icon: '🎒', label: txt.class3 },
    { id: 'Class 4', icon: '🔬', label: txt.class4 },
    { id: 'Class 5', icon: '🎓', label: txt.class5 },
  ], [txt]);

  return (
    <div className="animate-scale-in pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="md:col-span-2 bg-white dark:bg-slate-800 rounded-[3rem] p-8 border-8 border-white dark:border-slate-700 shadow-2xl flex items-center justify-between relative overflow-hidden transition-colors transform-gpu group hover:scale-[1.01] duration-500">
            <div className="z-10">
                <h2 className="text-4xl font-black text-gray-800 dark:text-white mb-2 tracking-tight">{txt.hello} {userProfile.name}! 👋</h2>
                <p className="text-gray-500 dark:text-gray-400 font-bold text-xl">{txt.funToday}</p>
            </div>
            <div className="text-8xl animate-float z-10 drop-shadow-lg">{userProfile.avatar}</div>
            <div className="absolute -right-4 -bottom-4 w-40 h-40 bg-yellow-100 dark:bg-slate-700 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-700"></div>
            <div className="absolute -left-4 -top-4 w-32 h-32 bg-blue-100 dark:bg-slate-700 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-700 delay-100"></div>
        </div>
        <div className="bg-gradient-to-br from-indigo-400 to-purple-500 rounded-[3rem] p-8 border-8 border-white dark:border-slate-700 shadow-2xl text-white relative overflow-hidden transform-gpu flex flex-col justify-center">
             <div className="flex items-center justify-between mb-4 relative z-10">
                 <div className="flex items-center gap-2">
                     <TrendingUp className="text-yellow-300 w-8 h-8" strokeWidth={3} />
                     <h3 className="font-black text-2xl">{txt.progress}</h3>
                 </div>
                 <span className="font-black text-3xl drop-shadow-md">৭০%</span>
             </div>
             <div className="w-full bg-black/20 rounded-full h-6 mb-2 relative z-10 p-1">
                 <div className="bg-yellow-400 h-full rounded-full w-[70%] shadow-[0_0_15px_rgba(250,204,21,0.6)] animate-pulse"></div>
             </div>
             <p className="text-indigo-100 text-lg font-bold relative z-10 text-center mt-2">{txt.goodJob}</p>
             <Star className="absolute -bottom-4 -right-4 text-white/20 w-32 h-32 rotate-12" />
        </div>
      </div>

      <div className="mb-12">
          <div className="flex items-center gap-3 mb-6 px-4">
              <div className="bg-white p-2 rounded-2xl shadow-sm">
                <GraduationCap className="text-yellow-500 fill-yellow-500 w-8 h-8" />
              </div>
              <h3 className="text-3xl font-black text-gray-800 dark:text-white drop-shadow-sm tracking-tight">{txt.selectClass}</h3>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 pt-4 snap-x px-4 scrollbar-hide -mx-4 md:mx-0">
              {classes.map((cls, idx) => (
                  <button
                    key={idx}
                    onClick={() => { playSound('pop'); setUserClass(cls.id); }}
                    className={`flex flex-col items-center justify-center min-w-[8rem] h-36 rounded-[2.5rem] border-b-[8px] transition-all duration-300 snap-center relative transform-gpu ${userClass === cls.id ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 border-indigo-300 dark:border-slate-600 scale-110 -translate-y-2 shadow-2xl z-10 ring-4 ring-white/50 dark:ring-slate-700' : 'bg-white/60 dark:bg-slate-800/60 text-gray-700 dark:text-gray-300 border-white/20 hover:bg-white/80 hover:-translate-y-2 backdrop-blur-md shadow-lg'}`}
                  >
                      <span className="text-5xl mb-3 filter drop-shadow-sm transform transition-transform group-hover:scale-110">{cls.icon}</span>
                      <span className="font-black text-xl tracking-tight">{cls.label}</span>
                      {userClass === cls.id && <div className="absolute -top-3 -right-3 bg-green-500 text-white p-1.5 rounded-full shadow-lg animate-scale-in border-4 border-white"><CheckCircleIcon /></div>}
                  </button>
              ))}
          </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-6 px-4">
            <div className="bg-white p-2 rounded-2xl shadow-sm">
                <Calendar className="text-pink-500 fill-pink-500 w-8 h-8" />
            </div>
            <h3 className="text-3xl font-black text-gray-800 dark:text-white drop-shadow-sm tracking-tight">{txt.todayLessons}</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2">
            {modules.map((m) => (
            <button
                key={m.id}
                onClick={() => { playSound('pop'); speak(m.title, settings.language === 'en' ? 'en-US' : 'bn-BD'); setView(m.id as View); }}
                className={`group relative ${m.color} p-6 h-52 rounded-[3rem] border-b-[12px] ${m.border} transform-gpu transition-all duration-200 active:border-b-0 active:translate-y-3 hover:scale-[1.03] flex flex-col items-center justify-center overflow-hidden shadow-xl z-0 hover:z-10`}
            >
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                
                {/* Large Icon Background */}
                <div className="absolute -right-4 -bottom-4 text-white/20 transform rotate-12 scale-150">
                    {m.icon}
                </div>

                <div className="text-7xl mb-4 drop-shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 z-10 animate-float">
                    {m.mascot}
                </div>
                
                <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-6 py-2 rounded-full shadow-lg flex items-center gap-2 transform group-hover:-translate-y-1 transition-transform w-max max-w-full z-10 border-2 border-white/50">
                    <span className="text-lg font-black text-gray-800 dark:text-gray-100 truncate tracking-tight">{m.title}</span>
                </div>
            </button>
            ))}
        </div>
      </div>
    </div>
  );
};

const CheckCircleIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

export default App;