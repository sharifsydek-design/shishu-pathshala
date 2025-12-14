
import React, { useState, useEffect } from 'react';
import { Play, Film, BookOpen, Calculator, Download, Check, Trash2, WifiOff, Loader } from 'lucide-react';
import { playSound } from '../services/audioService';

type Category = 'cartoon' | 'story' | 'math';

const VideoSection: React.FC = () => {
  const [category, setCategory] = useState<Category>('cartoon');
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [downloadedVideos, setDownloadedVideos] = useState<string[]>([]);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('downloadedVideos');
    if (saved) {
      setDownloadedVideos(JSON.parse(saved));
    }
  }, []);

  const handleDownload = (e: React.MouseEvent, videoId: string) => {
    e.stopPropagation();
    
    if (downloadedVideos.includes(videoId)) {
      // Delete
      playSound('click');
      const newDownloads = downloadedVideos.filter(id => id !== videoId);
      setDownloadedVideos(newDownloads);
      localStorage.setItem('downloadedVideos', JSON.stringify(newDownloads));
    } else {
      // Download
      playSound('pop');
      setDownloadingId(videoId);
      setTimeout(() => {
        const newDownloads = [...downloadedVideos, videoId];
        setDownloadedVideos(newDownloads);
        localStorage.setItem('downloadedVideos', JSON.stringify(newDownloads));
        setDownloadingId(null);
        playSound('success');
      }, 1500); // Simulate download delay
    }
  };

  const videos = {
    cartoon: [
      { id: '1', title: 'মীনার গল্প', thumbnail: 'bg-green-200', icon: '🦜' },
      { id: '2', title: 'টম ও জেরি', thumbnail: 'bg-blue-200', icon: '🐱' },
      { id: '3', title: 'সিসিমপুর', thumbnail: 'bg-yellow-200', icon: '🐸' },
      { id: '4', title: 'ডোরেমন', thumbnail: 'bg-sky-200', icon: '🤖' },
    ],
    story: [
      { id: '5', title: 'শেয়াল ও আঙ্গুর', thumbnail: 'bg-purple-200', icon: '🦊' },
      { id: '6', title: 'খরগোশ ও কচ্ছপ', thumbnail: 'bg-orange-200', icon: '🐢' },
      { id: '7', title: 'মিথ্যাবাদী রাখাল', thumbnail: 'bg-red-200', icon: '🤥' },
    ],
    math: [
      { id: '8', title: '১ থেকে ১০ গণনা', thumbnail: 'bg-indigo-200', icon: '🔢' },
      { id: '9', title: 'যোগের ধারণা', thumbnail: 'bg-pink-200', icon: '➕' },
      { id: '10', title: 'আকৃতি চেনা', thumbnail: 'bg-teal-200', icon: '🔺' },
    ]
  };

  const renderVideoPlayer = () => (
    <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 animate-fade-in-up">
      <div className="w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl relative aspect-video flex items-center justify-center border-4 border-gray-800">
         <div className="text-white text-center">
            <p className="text-6xl mb-4 animate-pulse">▶️</p>
            <p className="text-2xl font-bold">ভিডিও চলছে...</p>
            <p className="text-sm opacity-50 mt-2">(ইন্টারনেট বা অফলাইন ফাইল থেকে)</p>
         </div>
      </div>
      <button 
        onClick={() => { playSound('click'); setActiveVideo(null); }}
        className="mt-8 bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-full font-black text-xl shadow-lg active:scale-95 transition-transform"
      >
        বন্ধ করো ✖
      </button>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-red-200">
      {/* Header */}
      <div className="bg-red-100 p-6 border-b-4 border-red-200 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded-full border-2 border-red-300">
                <Play className="text-red-500 fill-current" />
            </div>
            <h2 className="text-3xl font-black text-red-800">ভিডিও ক্লাস</h2>
         </div>
         <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-400 border border-gray-200">
            <WifiOff size={14} /> অফলাইন মোড রেডি
         </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 p-4 bg-red-50 overflow-x-auto scrollbar-hide">
        <button 
            onClick={() => { playSound('pop'); setCategory('cartoon'); }}
            className={`flex-1 min-w-[120px] py-3 rounded-2xl font-bold flex items-center justify-center gap-2 border-b-4 transition-all ${category === 'cartoon' ? 'bg-green-500 text-white border-green-700' : 'bg-white text-gray-600 border-gray-200'}`}
        >
            <Film size={20} /> কার্টুন
        </button>
        <button 
            onClick={() => { playSound('pop'); setCategory('story'); }}
            className={`flex-1 min-w-[120px] py-3 rounded-2xl font-bold flex items-center justify-center gap-2 border-b-4 transition-all ${category === 'story' ? 'bg-purple-500 text-white border-purple-700' : 'bg-white text-gray-600 border-gray-200'}`}
        >
            <BookOpen size={20} /> গল্প
        </button>
        <button 
            onClick={() => { playSound('pop'); setCategory('math'); }}
            className={`flex-1 min-w-[120px] py-3 rounded-2xl font-bold flex items-center justify-center gap-2 border-b-4 transition-all ${category === 'math' ? 'bg-blue-500 text-white border-blue-700' : 'bg-white text-gray-600 border-gray-200'}`}
        >
            <Calculator size={20} /> শিক্ষা
        </button>
      </div>

      {/* Video Grid */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#FFF5F5]">
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {videos[category].map((video) => {
                const isDownloaded = downloadedVideos.includes(video.id);
                const isDownloading = downloadingId === video.id;

                return (
                <button 
                    key={video.id}
                    onClick={() => { playSound('click'); setActiveVideo(video.id); }}
                    className="bg-white rounded-3xl p-4 shadow-lg border-b-8 border-gray-100 hover:-translate-y-2 hover:border-b-[12px] hover:border-red-200 transition-all group text-left relative"
                >
                    <div className={`${video.thumbnail} aspect-video rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden`}>
                        <span className="text-6xl group-hover:scale-110 transition-transform">{video.icon}</span>
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-md">05:00</div>
                        
                        {/* Play Icon Overlay */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity scale-50 group-hover:scale-100 duration-300">
                            <Play className="text-red-500 fill-red-500 ml-1" />
                        </div>
                    </div>

                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 leading-tight mb-1">{video.title}</h3>
                            <p className="text-gray-400 text-xs font-bold flex items-center gap-1">
                                {isDownloaded ? <span className="text-green-500 flex items-center gap-1"><Check size={12}/> সেভ করা আছে</span> : 'ভিডিও দেখুন'}
                            </p>
                        </div>
                        
                        {/* Download Button */}
                        <div 
                            onClick={(e) => handleDownload(e, video.id)}
                            className={`p-2 rounded-full shadow-sm border-2 transition-all ${isDownloaded ? 'bg-green-100 border-green-200 text-green-600' : 'bg-gray-100 border-gray-200 text-gray-400 hover:bg-gray-200'}`}
                        >
                            {isDownloading ? (
                                <Loader size={20} className="animate-spin text-blue-500" />
                            ) : isDownloaded ? (
                                <Trash2 size={20} />
                            ) : (
                                <Download size={20} />
                            )}
                        </div>
                    </div>
                </button>
            )})}
         </div>
      </div>

      {activeVideo && renderVideoPlayer()}
    </div>
  );
};

export default VideoSection;
