
import React from 'react';
import { Volume2, VolumeX, Moon, Sun, Globe, Baby, Settings, Eye } from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsSectionProps {
  settings: AppSettings;
  updateSettings: (key: keyof AppSettings, value: any) => void;
}

const SettingsSection: React.FC<SettingsSectionProps> = ({ settings, updateSettings }) => {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-800 rounded-[3rem] shadow-[0_10px_0_#e5e7eb] dark:shadow-[0_10px_0_#1e293b] overflow-hidden border-8 border-gray-200 dark:border-slate-600 transition-colors">
      
      {/* Header */}
      <div className="bg-gray-100 dark:bg-slate-700 p-6 border-b-4 border-gray-200 dark:border-slate-600 flex items-center gap-4">
         <div className="bg-white dark:bg-slate-600 p-3 rounded-full border-2 border-gray-300 dark:border-slate-500">
            <Settings className="text-gray-600 dark:text-gray-200 w-8 h-8" />
         </div>
         <h2 className="text-3xl font-black text-gray-800 dark:text-white">
            {settings.language === 'en' ? 'Settings' : settings.language === 'hi' ? 'सेटिंग्स' : 'সেটিংস'}
         </h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-gray-50 dark:bg-slate-900">
         
         {/* Theme Toggle */}
         <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border-b-4 border-gray-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className={`p-4 rounded-full ${settings.theme === 'dark' ? 'bg-indigo-100 text-indigo-600' : 'bg-yellow-100 text-yellow-600'}`}>
                    {settings.theme === 'dark' ? <Moon size={32} /> : <Sun size={32} />}
                </div>
                <div>
                    <h3 className="text-xl font-black text-gray-800 dark:text-white">
                        {settings.language === 'en' ? 'Theme' : settings.language === 'hi' ? 'थीम' : 'থিম'}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 font-bold">
                        {settings.theme === 'dark' 
                            ? (settings.language === 'en' ? 'Dark Mode' : settings.language === 'hi' ? 'डार्क मोड' : 'ডার্ক মোড')
                            : (settings.language === 'en' ? 'Light Mode' : settings.language === 'hi' ? 'लाइट मोड' : 'লাইট মোড')}
                    </p>
                </div>
            </div>
            <div className="flex bg-gray-100 dark:bg-slate-700 p-1 rounded-full border-2 border-gray-200 dark:border-slate-600">
                <button 
                    onClick={() => updateSettings('theme', 'light')}
                    className={`px-6 py-2 rounded-full font-bold transition-all ${settings.theme === 'light' ? 'bg-white text-gray-800 shadow-md' : 'text-gray-400'}`}
                >
                    {settings.language === 'en' ? 'Day' : settings.language === 'hi' ? 'दिन' : 'দিন'}
                </button>
                <button 
                    onClick={() => updateSettings('theme', 'dark')}
                    className={`px-6 py-2 rounded-full font-bold transition-all ${settings.theme === 'dark' ? 'bg-slate-600 text-white shadow-md' : 'text-gray-400'}`}
                >
                    {settings.language === 'en' ? 'Night' : settings.language === 'hi' ? 'रात' : 'রাত'}
                </button>
            </div>
         </div>

         {/* Eye Protection Toggle */}
         <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border-b-4 border-gray-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="p-4 rounded-full bg-orange-100 text-orange-600">
                    <Eye size={32} />
                </div>
                <div>
                    <h3 className="text-xl font-black text-gray-800 dark:text-white">
                        {settings.language === 'en' ? 'Eye Care' : settings.language === 'hi' ? 'आंखों की सुरक्षा' : 'চোখের সুরক্ষা'}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 font-bold">
                        {settings.language === 'en' ? 'Blue-light Filter' : settings.language === 'hi' ? 'ब्लू-लाइट फिल्टर' : 'ব্লু-লাইট ফিল্টার'}
                    </p>
                </div>
            </div>
            <button 
                onClick={() => updateSettings('eyeProtection', !settings.eyeProtection)}
                className={`w-16 h-8 rounded-full p-1 transition-colors relative ${settings.eyeProtection ? 'bg-orange-500' : 'bg-gray-300'}`}
            >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform ${settings.eyeProtection ? 'translate-x-8' : 'translate-x-0'}`}></div>
            </button>
         </div>

         {/* Sound Toggle */}
         <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border-b-4 border-gray-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className={`p-4 rounded-full ${settings.soundEnabled ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {settings.soundEnabled ? <Volume2 size={32} /> : <VolumeX size={32} />}
                </div>
                <div>
                    <h3 className="text-xl font-black text-gray-800 dark:text-white">
                        {settings.language === 'en' ? 'Sound' : settings.language === 'hi' ? 'ध्वनि' : 'সাউন্ড'}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 font-bold">
                        {settings.soundEnabled 
                            ? (settings.language === 'en' ? 'On' : settings.language === 'hi' ? 'चालू' : 'চালু আছে') 
                            : (settings.language === 'en' ? 'Off' : settings.language === 'hi' ? 'बंद' : 'বন্ধ আছে')}
                    </p>
                </div>
            </div>
            <button 
                onClick={() => updateSettings('soundEnabled', !settings.soundEnabled)}
                className={`w-16 h-8 rounded-full p-1 transition-colors relative ${settings.soundEnabled ? 'bg-green-500' : 'bg-gray-300'}`}
            >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform ${settings.soundEnabled ? 'translate-x-8' : 'translate-x-0'}`}></div>
            </button>
         </div>

         {/* Language Toggle */}
         <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border-b-4 border-gray-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="p-4 rounded-full bg-blue-100 text-blue-600">
                    <Globe size={32} />
                </div>
                <div>
                    <h3 className="text-xl font-black text-gray-800 dark:text-white">
                        {settings.language === 'en' ? 'Language' : settings.language === 'hi' ? 'भाषा' : 'ভাষা'}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 font-bold">
                        {settings.language === 'bn' ? 'বাংলা' : settings.language === 'en' ? 'English' : 'हिन्दी'}
                    </p>
                </div>
            </div>
            <div className="flex gap-2">
                 <button 
                    onClick={() => updateSettings('language', 'bn')}
                    className={`w-12 h-12 rounded-full border-4 flex items-center justify-center font-bold text-lg transition-all ${settings.language === 'bn' ? 'border-blue-500 bg-blue-100 text-blue-700 scale-110' : 'border-gray-200 text-gray-400'}`}
                 >
                    বাং
                 </button>
                 <button 
                    onClick={() => updateSettings('language', 'en')}
                    className={`w-12 h-12 rounded-full border-4 flex items-center justify-center font-bold text-lg transition-all ${settings.language === 'en' ? 'border-blue-500 bg-blue-100 text-blue-700 scale-110' : 'border-gray-200 text-gray-400'}`}
                 >
                    EN
                 </button>
                 <button 
                    onClick={() => updateSettings('language', 'hi')}
                    className={`w-12 h-12 rounded-full border-4 flex items-center justify-center font-bold text-lg transition-all ${settings.language === 'hi' ? 'border-blue-500 bg-blue-100 text-blue-700 scale-110' : 'border-gray-200 text-gray-400'}`}
                 >
                    अ
                 </button>
            </div>
         </div>

         {/* Child Mode */}
         <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border-b-4 border-gray-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="p-4 rounded-full bg-pink-100 text-pink-600">
                    <Baby size={32} />
                </div>
                <div>
                    <h3 className="text-xl font-black text-gray-800 dark:text-white">
                        {settings.language === 'en' ? 'Child Mode' : settings.language === 'hi' ? 'चाइल्ड मोड' : 'চাইল্ড মোড'}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 font-bold">
                        {settings.language === 'en' ? 'Simple Interface' : settings.language === 'hi' ? 'सरल इंटरफ़ेस' : 'সহজ ইন্টারফেস'}
                    </p>
                </div>
            </div>
            <button 
                onClick={() => updateSettings('childMode', !settings.childMode)}
                className={`w-16 h-8 rounded-full p-1 transition-colors relative ${settings.childMode ? 'bg-pink-500' : 'bg-gray-300'}`}
            >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform ${settings.childMode ? 'translate-x-8' : 'translate-x-0'}`}></div>
            </button>
         </div>

      </div>
    </div>
  );
};

export default SettingsSection;
