import React, { useState } from 'react';
import { User, Edit2, Save, TrendingUp, Calendar, ChevronLeft } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileSectionProps {
  profile: UserProfile;
  updateProfile: (p: UserProfile) => void;
  goBack: () => void;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ profile, updateProfile, goBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(profile.name);

  const avatars = ['🦁', '🐰', '🦊', '🐼', '🐸', '🐯', '🦄', '🦖', '👧', '👦', '🧑‍🚀', '🧚'];

  const handleSaveName = () => {
    updateProfile({ ...profile, name: tempName });
    setIsEditing(false);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-indigo-200">
      {/* Header / Cover */}
      <div className="bg-indigo-100 p-8 flex flex-col items-center relative border-b-4 border-indigo-200">
         <button 
            onClick={goBack}
            className="absolute top-6 left-6 bg-white p-2 rounded-full shadow-sm hover:bg-indigo-50"
         >
             <ChevronLeft className="text-indigo-600" size={24} />
         </button>
         
         <div className="w-32 h-32 bg-white rounded-full border-4 border-indigo-300 shadow-xl flex items-center justify-center text-7xl mb-4 relative animate-scale-in">
            {profile.avatar}
            <div className="absolute bottom-0 right-0 bg-green-500 w-8 h-8 rounded-full border-4 border-white"></div>
         </div>
         
         {isEditing ? (
             <div className="flex gap-2 animate-fade-in-up">
                 <input 
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="px-4 py-2 rounded-xl border-2 border-indigo-300 font-bold text-center text-xl w-48 focus:outline-none focus:border-indigo-500"
                    autoFocus
                 />
                 <button onClick={handleSaveName} className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-xl transition-colors shadow-sm"><Save size={20}/></button>
             </div>
         ) : (
             <div className="flex items-center gap-2 animate-fade-in-up">
                 <h2 className="text-3xl font-black text-indigo-900">{profile.name}</h2>
                 <button onClick={() => setIsEditing(true)} className="text-indigo-400 hover:text-indigo-600 p-1 bg-white rounded-full shadow-sm"><Edit2 size={16}/></button>
             </div>
         )}
         <p className="text-indigo-600 font-bold mt-2 bg-white/50 px-4 py-1 rounded-full text-sm">লেভেল: {profile.level === 'Beginner' ? 'নতুন শিক্ষার্থী' : profile.level === 'Intermediate' ? 'মাঝারি' : 'অগ্রসর'} | বয়স: {profile.age}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[#F8FAFF]">
          
          {/* Avatar Selection */}
          <section className="animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              <h3 className="text-xl font-black text-gray-700 mb-4 flex items-center gap-2">
                  <User className="text-indigo-500" /> ক্যারেক্টার বাছুন
              </h3>
              <div className="flex flex-wrap gap-4 justify-center bg-white p-6 rounded-3xl shadow-sm border border-indigo-50">
                  {avatars.map(av => (
                      <button 
                        key={av} 
                        onClick={() => updateProfile({...profile, avatar: av})}
                        className={`text-4xl p-4 rounded-2xl transition-all ${profile.avatar === av ? 'bg-indigo-100 border-2 border-indigo-400 scale-110 shadow-md transform' : 'hover:bg-gray-100 border-2 border-transparent hover:scale-105'}`}
                      >
                          {av}
                      </button>
                  ))}
              </div>
          </section>

          {/* Details */}
          <section className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <h3 className="text-xl font-black text-gray-700 mb-4 flex items-center gap-2">
                  <Calendar className="text-indigo-500" /> বয়স ও লেভেল
              </h3>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-indigo-50 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                      <label className="block text-gray-500 font-bold mb-2">বয়স: {profile.age} বছর</label>
                      <input 
                        type="range" 
                        min="3" 
                        max="12" 
                        value={profile.age} 
                        onChange={(e) => updateProfile({...profile, age: parseInt(e.target.value)})}
                        className="w-full accent-indigo-500 h-4 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-gray-400 font-bold mt-2">
                          <span>৩</span><span>১২</span>
                      </div>
                  </div>
                  <div>
                      <label className="block text-gray-500 font-bold mb-2">লেভেল</label>
                      <div className="flex gap-2">
                          {['Beg', 'Int', 'Adv'].map(l => (
                              <button 
                                key={l}
                                onClick={() => updateProfile({...profile, level: l === 'Beg' ? 'Beginner' : l === 'Int' ? 'Intermediate' : 'Advanced'})}
                                className={`flex-1 py-2 rounded-xl font-bold text-sm transition-all ${profile.level.startsWith(l === 'Beg' ? 'Beginner' : l === 'Int' ? 'Intermediate' : 'Advanced') ? 'bg-indigo-500 text-white shadow-md' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                              >
                                  {l === 'Beg' ? 'সহজ' : l === 'Int' ? 'মাঝারি' : 'কঠিন'}
                              </button>
                          ))}
                      </div>
                  </div>
              </div>
          </section>

          {/* Learning Stats */}
          <section className="animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <h3 className="text-xl font-black text-gray-700 mb-4 flex items-center gap-2">
                  <TrendingUp className="text-indigo-500" /> শেখার অগ্রগতি
              </h3>
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-indigo-50 space-y-4">
                  <SkillBar subject="বাংলা" progress={75} color="bg-pink-500" />
                  <SkillBar subject="English" progress={60} color="bg-blue-500" />
                  <SkillBar subject="গণিত" progress={85} color="bg-yellow-500" />
                  <SkillBar subject="সাধারণ জ্ঞান" progress={50} color="bg-green-500" />
              </div>
          </section>
      </div>
    </div>
  );
};

const SkillBar = ({subject, progress, color}: {subject: string, progress: number, color: string}) => (
    <div>
        <div className="flex justify-between mb-1">
            <span className="font-bold text-gray-600">{subject}</span>
            <span className="font-bold text-gray-400">{progress}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div className={`h-3 rounded-full ${color} transition-all duration-1000 ease-out`} style={{width: `${progress}%`}}></div>
        </div>
    </div>
);

export default ProfileSection;