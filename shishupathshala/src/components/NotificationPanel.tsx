
import React from 'react';
import { Bell, BookOpen, Star, AlertCircle, X, Settings } from 'lucide-react';

interface NotificationPanelProps {
  onClose: () => void;
  onOpenSettings: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ onClose, onOpenSettings }) => {
  const notifications = [
    { id: 1, title: 'দৈনিক পড়ার সময়!', desc: 'আজকের পাঠ শেষ করেছো কি?', icon: <BookOpen className="text-blue-500" />, time: '১০ মিনিট আগে' },
    { id: 2, title: 'অভিভাবক অ্যালার্ট', desc: 'আপনার শিশুর অগ্রগতি দেখুন।', icon: <AlertCircle className="text-orange-500" />, time: '১ ঘণ্টা আগে' },
    { id: 3, title: 'নতুন গল্প!', desc: '"কাক ও কলসি" গল্পটি যুক্ত হয়েছে।', icon: <Star className="text-yellow-500" />, time: '২ ঘণ্টা আগে' },
  ];

  return (
    <div className="absolute top-20 right-4 w-80 md:w-96 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border-4 border-gray-100 dark:border-slate-600 z-50 animate-scale-in origin-top-right overflow-hidden">
      <div className="bg-gray-50 dark:bg-slate-700 p-4 border-b-2 border-gray-100 dark:border-slate-600 flex justify-between items-center">
         <div className="flex items-center gap-2">
             <Bell className="text-gray-600 dark:text-gray-200" size={20} />
             <h3 className="font-black text-gray-800 dark:text-white">নোটিফিকেশন</h3>
         </div>
         <div className="flex items-center gap-1">
             <button 
                onClick={onOpenSettings} 
                className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-full transition-colors group"
                title="সেটিংস"
             >
                 <Settings size={20} className="text-gray-500 dark:text-gray-300 group-hover:rotate-90 transition-transform duration-300" />
             </button>
             <button 
                onClick={onClose} 
                className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-full transition-colors"
                title="বন্ধ করুন"
             >
                 <X size={20} className="text-gray-500 dark:text-gray-300" />
             </button>
         </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.map(n => (
            <div key={n.id} className="p-4 border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors flex gap-3">
                <div className="bg-white dark:bg-slate-600 p-2 rounded-full shadow-sm h-fit">
                    {n.icon}
                </div>
                <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm mb-1">{n.title}</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold mb-1">{n.desc}</p>
                    <span className="text-xs text-gray-400 font-bold">{n.time}</span>
                </div>
            </div>
        ))}
      </div>
      <div className="p-2 bg-gray-50 dark:bg-slate-700 text-center">
          <button className="text-blue-500 font-bold text-xs hover:underline">সবগুলো মুছুন</button>
      </div>
    </div>
  );
};

export default NotificationPanel;
