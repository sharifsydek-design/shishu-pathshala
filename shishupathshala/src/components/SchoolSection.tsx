
import React, { useState, useEffect } from 'react';
import { BookOpen, PenTool, ClipboardList, Brain, Send, CheckCircle, Clock, ChevronRight, GraduationCap, ArrowLeft, Star, Download, Check, Calendar, Upload, FileText, UserCheck, TrendingUp, AlertCircle, Volume2 } from 'lucide-react';
import { getChatResponse } from '../services/geminiService';
import { playSound, speak } from '../services/audioService';

interface SchoolSectionProps {
  userClass: string;
}

type Tab = 'syllabus' | 'homework' | 'exam' | 'attendance';

const SchoolSection: React.FC<SchoolSectionProps> = ({ userClass }) => {
  const [activeTab, setActiveTab] = useState<Tab>('syllabus');

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-cyan-200">
      {/* Header */}
      <div className="bg-cyan-100 p-6 border-b-4 border-cyan-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-white p-3 rounded-full border-2 border-cyan-300 shadow-sm">
            <GraduationCap className="text-cyan-600 w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-cyan-900">আমার স্কুল</h2>
            <p className="text-cyan-700 font-bold">শ্রেণী: <span className="bg-white px-3 py-0.5 rounded-lg border border-cyan-200 text-cyan-800 shadow-sm">{userClass}</span></p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex p-4 gap-2 bg-cyan-50 overflow-x-auto scrollbar-hide">
        <TabButton 
          active={activeTab === 'syllabus'} 
          onClick={() => { playSound('pop'); setActiveTab('syllabus'); }} 
          icon={<BookOpen size={20} />} 
          label="পাঠ্যবই" 
          color="blue"
        />
        <TabButton 
          active={activeTab === 'homework'} 
          onClick={() => { playSound('pop'); setActiveTab('homework'); }} 
          icon={<PenTool size={20} />} 
          label="হোমওয়ার্ক" 
          color="purple"
        />
        <TabButton 
          active={activeTab === 'attendance'} 
          onClick={() => { playSound('pop'); setActiveTab('attendance'); }} 
          icon={<UserCheck size={20} />} 
          label="উপস্থিতি" 
          color="green"
        />
        <TabButton 
          active={activeTab === 'exam'} 
          onClick={() => { playSound('pop'); setActiveTab('exam'); }} 
          icon={<ClipboardList size={20} />} 
          label="পরীক্ষা" 
          color="rose"
        />
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#F0FBFC]">
        {activeTab === 'syllabus' && <SyllabusView userClass={userClass} />}
        {activeTab === 'homework' && <HomeworkSection userClass={userClass} />}
        {activeTab === 'attendance' && <AttendanceView />}
        {activeTab === 'exam' && <ModelTestView userClass={userClass} />}
      </div>
    </div>
  );
};

const TabButton: React.FC<{active: boolean, onClick: () => void, icon: React.ReactNode, label: string, color: string}> = ({ active, onClick, icon, label, color }) => {
  const colorClasses = {
    blue: active ? 'bg-blue-500 text-white border-blue-700' : 'bg-white text-gray-600 border-gray-200',
    purple: active ? 'bg-purple-500 text-white border-purple-700' : 'bg-white text-gray-600 border-gray-200',
    green: active ? 'bg-green-500 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200',
    rose: active ? 'bg-rose-500 text-white border-rose-700' : 'bg-white text-gray-600 border-gray-200',
  };

  return (
    <button 
      onClick={onClick}
      className={`flex-1 min-w-[130px] py-3 rounded-2xl font-bold flex items-center justify-center gap-2 border-b-4 transition-all active:scale-95 active:border-b-0 ${colorClasses[color as keyof typeof colorClasses]}`}
    >
      {icon} {label}
    </button>
  );
};

// --- Sub Components ---

const SyllabusView: React.FC<{userClass: string}> = ({ userClass }) => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState<string | null>(null);
  const [savedLessons, setSavedLessons] = useState<string[]>([]);

  // Class-wise Content Logic
  const getSubjectsForClass = (cls: string) => {
    const common = [
        { id: 'bangla', name: 'বাংলা', icon: '📖', color: 'bg-emerald-100', borderColor: 'border-emerald-300' },
        { id: 'english', name: 'ইংরেজি', icon: '🅰️', color: 'bg-indigo-100', borderColor: 'border-indigo-300' },
        { id: 'math', name: 'গণিত', icon: '🔢', color: 'bg-amber-100', borderColor: 'border-amber-300' },
    ];
    
    if (['Play', 'Nursery', 'KG'].includes(cls)) {
        return common; // Just basics
    }
    
    // Classes 1-5 get Science and Religion
    return [
        ...common,
        { id: 'science', name: 'বিজ্ঞান', icon: '🔬', color: 'bg-teal-100', borderColor: 'border-teal-300' },
        { id: 'religion', name: 'ধর্ম শিক্ষা', icon: '🕌', color: 'bg-purple-100', borderColor: 'border-purple-300' },
    ];
  };

  const getChapters = (subjectId: string, cls: string) => {
      const isJunior = ['Play', 'Nursery', 'KG'].includes(cls);
      
      if (subjectId === 'bangla') return isJunior ? ['স্বরবর্ণ', 'ব্যঞ্জনবর্ণ', 'ছড়া', 'শব্দ গঠন'] : ['গল্প: সততার পুরস্কার', 'কবিতা: আমাদের গ্রাম', 'ব্যাকরণ: ভাষা', 'রচনা: আমার মা'];
      if (subjectId === 'english') return isJunior ? ['Alphabet A-Z', 'Rhymes', 'Colors Name', 'Fruits Name'] : ['Unit 1: Hello!', 'Unit 2: My Family', 'Grammar: Noun', 'Paragraph: My School'];
      if (subjectId === 'math') return isJunior ? ['সংখ্যা (১-১০)', 'আকৃতি', 'ছোট-বড়', 'যোগ'] : ['অধ্যায় ১: গুণ', 'অধ্যায় ২: ভাগ', 'অধ্যায় ৩: পরিমাপ', 'জ্যামিতি'];
      
      return ["অধ্যায় ১: পরিচিতি", "অধ্যায় ২: মূল বিষয়বস্তু", "অধ্যায় ৩: অনুশীলনী", "অধ্যায় ৪: সৃজনশীল"];
  };

  const subjects = getSubjectsForClass(userClass);
  const chapters = selectedSubject ? getChapters(selectedSubject, userClass) : [];

  const toggleSaveLesson = (e: React.MouseEvent, chapter: string) => {
      e.stopPropagation();
      if(savedLessons.includes(chapter)) {
          setSavedLessons(savedLessons.filter(l => l !== chapter));
          playSound('click');
      } else {
          setSavedLessons([...savedLessons, chapter]);
          playSound('success');
      }
  };

  // Detailed Lesson View Logic
  if (activeChapter && selectedSubject) {
      return (
          <ChapterReader 
            chapter={activeChapter} 
            subjectName={subjects.find(s => s.id === selectedSubject)?.name || ''}
            onBack={() => setActiveChapter(null)}
          />
      );
  }

  if (selectedSubject) {
    const subject = subjects.find(s => s.id === selectedSubject);
    return (
        <div className="animate-fade-in-up">
            <button 
                onClick={() => { playSound('click'); setSelectedSubject(null); }}
                className="flex items-center gap-2 text-cyan-700 font-bold mb-4 hover:bg-cyan-100 px-3 py-1 rounded-full w-fit"
            >
                <ArrowLeft size={20} /> পিছনে যাও
            </button>
            
            <div className={`${subject?.color} p-6 rounded-3xl border-b-8 ${subject?.borderColor} mb-6 flex items-center gap-4`}>
                <span className="text-5xl animate-bounce-slow">{subject?.icon}</span>
                <div>
                    <h3 className="text-3xl font-black text-gray-800">{subject?.name}</h3>
                    <p className="text-gray-600 font-bold opacity-70">শ্রেণী: {userClass}</p>
                </div>
            </div>

            <div className="space-y-4">
                {chapters.map((chap, idx) => {
                    const isSaved = savedLessons.includes(chap);
                    return (
                        <button 
                            key={idx} 
                            onClick={() => { playSound('pop'); setActiveChapter(chap); }}
                            className="w-full bg-white p-4 rounded-2xl border-2 border-gray-100 shadow-sm flex items-center justify-between group hover:border-cyan-300 transition-all text-left active:scale-[0.99] hover:bg-cyan-50"
                        >
                            <div className="flex items-center gap-3">
                                <div className="bg-cyan-100 text-cyan-700 font-black w-10 h-10 rounded-full flex items-center justify-center text-lg">{idx+1}</div>
                                <div>
                                    <span className="font-bold text-gray-700 text-lg group-hover:text-cyan-800 block">{chap}</span>
                                    <span className="text-xs text-gray-400 font-semibold">পড়তে ট্যাপ করো</span>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                {isSaved && <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold">সেভ করা</span>}
                                <div 
                                    onClick={(e) => toggleSaveLesson(e, chap)}
                                    className={`p-2 rounded-full hover:bg-gray-100 ${isSaved ? 'text-green-500' : 'text-gray-300 hover:text-cyan-500'}`}
                                >
                                    {isSaved ? <Check size={20} /> : <Download size={20} />}
                                </div>
                                <ChevronRight className="text-gray-300 group-hover:text-cyan-500" />
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in-up">
        {subjects.map(sub => (
            <button 
                key={sub.id} 
                onClick={() => { playSound('pop'); setSelectedSubject(sub.id); }}
                className={`${sub.color} p-6 rounded-[2rem] border-b-8 ${sub.borderColor} flex flex-col items-center justify-center gap-3 shadow-lg hover:scale-[1.02] active:scale-95 transition-all group`}
            >
                <span className="text-6xl drop-shadow-sm group-hover:scale-110 transition-transform">{sub.icon}</span>
                <span className="text-2xl font-black text-gray-800">{sub.name}</span>
            </button>
        ))}
    </div>
  );
};

const ChapterReader: React.FC<{chapter: string, subjectName: string, onBack: () => void}> = ({ chapter, subjectName, onBack }) => {
    // Simulated Content Generator based on chapter name
    const getContent = (title: string) => {
        if (title.includes('স্বরবর্ণ')) return "বাংলা ভাষায় মোট ১১টি স্বরবর্ণ আছে।\n\nঅ, আ, ই, ঈ, উ, ঊ, ঋ, এ, ঐ, ও, ঔ।\n\nএগুলো অন্য বর্ণের সাহায্য ছাড়া নিজেই উচ্চারিত হতে পারে।";
        if (title.includes('ব্যঞ্জনবর্ণ')) return "বাংলা ভাষায় মোট ৩৯টি ব্যঞ্জনবর্ণ আছে।\n\nক, খ, গ, ঘ, ঙ...\n\nএগুলো স্বরবর্ণের সাহায্য ছাড়া উচ্চারিত হতে পারে না।";
        if (title.includes('Alphabet')) return "There are 26 letters in the English Alphabet.\n\nA, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z.\n\n5 are Vowels (A, E, I, O, U) and 21 are Consonants.";
        if (title.includes('সংখ্যা')) return "সংখ্যা গণনা:\n\n১ - এক (One)\n২ - দুই (Two)\n৩ - তিন (Three)\n৪ - চার (Four)\n৫ - পাঁচ (Five)\n\nএসো আমরা একসাথে গণনা করি!";
        if (title.includes('সততার')) return "এক গ্রামে এক কাঠুরে বাস করত। সে ছিল খুব গরিব। একদিন সে নদীর ধারে কাঠ কাটছিল। হঠাৎ তার কুড়ালটি নদীতে পড়ে গেল...\n\n(গল্পটি সততার শিক্ষা দেয়)";
        if (title.includes('My Family')) return "I have a wonderful family.\n\nMy father is a doctor.\nMy mother is a teacher.\nI have a little sister.\nWe live happily together.";
        
        return `${title} অধ্যায়টিতে আমরা গুরুত্বপূর্ণ বিষয় সম্পর্কে জানব। মনোযোগ দিয়ে পড়লে তুমি অনেক কিছু শিখতে পারবে। নিয়মিত অনুশীলন করা সাফল্যের চাবিকাঠি।`;
    };

    const content = getContent(chapter);

    return (
        <div className="flex flex-col h-full animate-fade-in-up">
            <div className="flex items-center justify-between mb-4">
                <button 
                    onClick={() => { playSound('click'); onBack(); }}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm text-gray-600 font-bold hover:bg-gray-50"
                >
                    <ArrowLeft size={20} /> বন্ধ করো
                </button>
                <button 
                    onClick={() => { playSound('pop'); speak(content, chapter.includes('English') || chapter.includes('Unit') ? 'en-US' : 'bn-BD'); }}
                    className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full shadow-md font-bold hover:bg-green-600 active:scale-95"
                >
                    <Volume2 size={20} /> পড়ে শোনাও
                </button>
            </div>

            <div className="bg-white p-8 rounded-[2rem] border-4 border-cyan-100 shadow-sm flex-1 overflow-y-auto relative">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <BookOpen size={100} className="text-cyan-500" />
                </div>
                
                <h2 className="text-3xl font-black text-cyan-800 mb-2">{chapter}</h2>
                <p className="text-cyan-500 font-bold mb-6 text-sm bg-cyan-50 inline-block px-3 py-1 rounded-lg">{subjectName}</p>
                
                <div className="prose prose-xl max-w-none text-gray-700 font-medium whitespace-pre-wrap leading-relaxed">
                    {content}
                </div>

                <div className="mt-8 flex justify-center">
                    <button onClick={() => { playSound('success'); onBack(); }} className="bg-cyan-100 text-cyan-700 px-6 py-2 rounded-xl font-bold hover:bg-cyan-200">
                        পড়া শেষ ✅
                    </button>
                </div>
            </div>
        </div>
    );
};

const HomeworkSection: React.FC<{userClass: string}> = ({ userClass }) => {
    const [mode, setMode] = useState<'ai' | 'upload'>('ai');

    return (
        <div className="flex flex-col h-full animate-fade-in-up">
            <div className="flex bg-purple-100 p-1 rounded-xl mb-4">
                <button 
                    onClick={() => setMode('ai')}
                    className={`flex-1 py-2 rounded-lg font-bold transition-all ${mode === 'ai' ? 'bg-white text-purple-600 shadow-sm' : 'text-purple-400'}`}
                >
                    শিক্ষককে প্রশ্ন (AI)
                </button>
                <button 
                    onClick={() => setMode('upload')}
                    className={`flex-1 py-2 rounded-lg font-bold transition-all ${mode === 'upload' ? 'bg-white text-purple-600 shadow-sm' : 'text-purple-400'}`}
                >
                    হোমওয়ার্ক জমা
                </button>
            </div>
            {mode === 'ai' ? <HomeworkAI userClass={userClass} /> : <HomeworkUpload />}
        </div>
    );
};

const HomeworkAI: React.FC<{userClass: string}> = ({ userClass }) => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAsk = async () => {
        if (!question.trim()) return;
        playSound('pop');
        setLoading(true);
        setAnswer('');
        
        const prompt = `Class: ${userClass}. Question: ${question}. Explain simply in Bengali like a school teacher.`;
        const result = await getChatResponse(prompt, []);
        
        setAnswer(result);
        setLoading(false);
        playSound('success');
        speak(result);
    };

    return (
        <div className="flex flex-col h-full">
             <div className="flex-1 overflow-y-auto mb-4 bg-white rounded-3xl p-4 border-2 border-purple-50">
                 {!answer && !loading && (
                     <div className="h-full flex flex-col items-center justify-center text-purple-300 opacity-60">
                         <Brain size={64} className="mb-4"/>
                         <p className="font-bold text-lg">তোমার প্রশ্ন এখানে লেখ...</p>
                     </div>
                 )}
                 {answer && (
                     <div className="bg-purple-50 p-6 rounded-3xl border-l-8 border-green-400 shadow-sm">
                         <h4 className="font-bold text-green-600 mb-2 flex items-center gap-2">
                             <CheckCircle size={20} /> উত্তর:
                         </h4>
                         <p className="text-gray-700 text-lg whitespace-pre-wrap leading-relaxed">{answer}</p>
                     </div>
                 )}
                 {loading && (
                     <div className="text-center text-purple-400 font-bold animate-pulse mt-10">
                         শিক্ষক ভাবছেন... 🤔
                     </div>
                 )}
             </div>

             <div className="flex gap-2">
                 <input 
                    type="text" 
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="প্রশ্ন লেখ..." 
                    className="flex-1 border-4 border-purple-100 rounded-2xl px-4 py-3 font-bold focus:outline-none focus:border-purple-400"
                    onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                 />
                 <button 
                    onClick={handleAsk}
                    disabled={loading || !question}
                    className="bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-2xl shadow-lg border-b-4 border-purple-700 active:border-b-0 active:translate-y-1 transition-all disabled:opacity-50"
                 >
                     <Send size={24} />
                 </button>
             </div>
        </div>
    );
};

const HomeworkUpload: React.FC = () => {
    const [isUploading, setIsUploading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleUpload = () => {
        playSound('click');
        setIsUploading(true);
        setTimeout(() => {
            setIsUploading(false);
            setSuccess(true);
            playSound('success');
        }, 2000);
    };

    if (success) {
        return (
            <div className="h-full flex flex-col items-center justify-center bg-green-50 rounded-3xl border-4 border-green-100 p-8 text-center animate-scale-in">
                <div className="bg-white p-4 rounded-full shadow-lg mb-6">
                    <CheckCircle size={64} className="text-green-500" />
                </div>
                <h3 className="text-3xl font-black text-green-700 mb-2">জমা দেওয়া হয়েছে!</h3>
                <p className="text-green-600 font-bold mb-8">তোমার শিক্ষক শীঘ্রই এটি দেখবেন।</p>
                <button 
                    onClick={() => setSuccess(false)}
                    className="bg-green-500 text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-green-600"
                >
                    আরো জমা দাও
                </button>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col p-4 bg-white rounded-3xl border-2 border-purple-50">
            <h3 className="text-xl font-black text-gray-700 mb-6 flex items-center gap-2">
                <Upload className="text-purple-500" /> খাতার ছবি আপলোড করো
            </h3>
            
            <div className="flex-1 border-4 border-dashed border-purple-200 rounded-3xl flex flex-col items-center justify-center bg-purple-50 hover:bg-purple-100 transition-colors cursor-pointer group mb-6 relative overflow-hidden" onClick={handleUpload}>
                 <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                     <div className="bg-white p-4 rounded-full shadow-md mb-4 group-hover:scale-110 transition-transform">
                         <FileText size={40} className="text-purple-400" />
                     </div>
                     <p className="text-purple-400 font-bold text-lg">এখানে ট্যাপ করো</p>
                     <p className="text-purple-300 text-sm">বা ছবি টেনে আনো</p>
                 </div>
                 {isUploading && (
                     <div className="absolute inset-0 bg-purple-500/10 z-20 flex items-center justify-center backdrop-blur-sm">
                         <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                     </div>
                 )}
            </div>

            <div className="space-y-3">
                <input placeholder="বিষয় (যেমন: গণিত)" className="w-full bg-gray-50 p-3 rounded-xl border border-gray-200 font-bold focus:outline-none focus:border-purple-300" />
                <button 
                    onClick={handleUpload}
                    disabled={isUploading}
                    className="w-full bg-purple-500 hover:bg-purple-600 text-white py-4 rounded-2xl font-black shadow-lg border-b-4 border-purple-700 active:border-b-0 active:translate-y-1 transition-all"
                >
                    {isUploading ? 'আপলোড হচ্ছে...' : 'জমা দাও'}
                </button>
            </div>
        </div>
    );
};

const AttendanceView: React.FC = () => {
    const [marked, setMarked] = useState(false);
    const [stats, setStats] = useState({ present: 18, total: 22 });

    const handleMark = () => {
        if(!marked) {
            playSound('success');
            setMarked(true);
            setStats(s => ({...s, present: s.present + 1}));
        }
    };

    return (
        <div className="flex flex-col h-full animate-fade-in-up">
            <div className="bg-green-50 p-6 rounded-3xl border-4 border-green-100 mb-6 flex items-center justify-between">
                <div>
                    <h3 className="text-green-800 font-black text-xl mb-1">আজকের উপস্থিতি</h3>
                    <p className="text-green-600 font-bold text-sm">{new Date().toLocaleDateString('bn-BD', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                <button 
                    onClick={handleMark}
                    disabled={marked}
                    className={`px-6 py-3 rounded-2xl font-black shadow-md border-b-4 transition-all flex items-center gap-2 ${marked ? 'bg-gray-200 text-gray-400 border-gray-300 cursor-default' : 'bg-green-500 text-white border-green-700 hover:bg-green-600 active:scale-95 active:border-b-0'}`}
                >
                    {marked ? <><CheckCircle size={20} /> উপস্থিত</> : 'মার্ক করো'}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
                    <span className="text-4xl font-black text-green-500 mb-1">{stats.present}</span>
                    <span className="text-gray-500 font-bold text-sm">মোট উপস্থিত</span>
                </div>
                <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
                    <span className="text-4xl font-black text-orange-500 mb-1">{Math.round((stats.present / stats.total) * 100)}%</span>
                    <span className="text-gray-500 font-bold text-sm">উপস্থিতির হার</span>
                </div>
            </div>

            <div className="flex-1 bg-white rounded-3xl border-2 border-gray-100 p-6 shadow-sm">
                 <h4 className="font-bold text-gray-700 mb-4 flex items-center gap-2"><Calendar size={20} className="text-blue-500"/> এই মাসের রেকর্ড</h4>
                 <div className="grid grid-cols-7 gap-2">
                     {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                         <div key={i} className="text-center font-bold text-gray-400 text-xs mb-2">{d}</div>
                     ))}
                     {Array.from({length: 30}).map((_, i) => {
                         const isPresent = i < 20 && i % 7 !== 5; // Mock data
                         const isToday = i === 23; 
                         return (
                             <div 
                                key={i} 
                                className={`aspect-square rounded-lg flex items-center justify-center font-bold text-sm 
                                    ${isToday && marked ? 'bg-green-500 text-white shadow-md scale-110' : 
                                      isToday ? 'bg-gray-200 text-gray-600 border-2 border-green-500' :
                                      isPresent ? 'bg-green-100 text-green-700' : 'bg-gray-50 text-gray-300'}`}
                             >
                                 {i + 1}
                             </div>
                         );
                     })}
                 </div>
            </div>
        </div>
    );
};

const ModelTestView: React.FC<{userClass: string}> = ({ userClass }) => {
    return (
        <div className="space-y-4 animate-fade-in-up">
            <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100 mb-4">
                <p className="text-rose-800 font-bold text-center flex items-center justify-center gap-2">
                    <AlertCircle size={20} />
                    তোমার আসন্ন পরীক্ষা এবং মডেল টেস্টগুলো
                </p>
            </div>

            {['বাংলা ১ম পত্র', 'English', 'গণিত', 'বিজ্ঞান'].map((subject, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border-2 border-gray-100 flex items-center justify-between group hover:border-rose-200 transition-colors">
                    <div>
                        <h3 className="text-xl font-black text-gray-800 mb-1">{subject}</h3>
                        <div className="flex items-center gap-4 text-sm font-bold text-gray-400">
                            <span className="flex items-center gap-1"><Clock size={16} /> ২০ মিনিট</span>
                            <span className="flex items-center gap-1"><Star size={16} /> ২৫ নম্বর</span>
                        </div>
                    </div>
                    <button 
                        onClick={() => playSound('success')}
                        className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-full font-bold shadow-md active:scale-95 transition-all"
                    >
                        শুরু করো
                    </button>
                </div>
            ))}
        </div>
    );
};

export default SchoolSection;
