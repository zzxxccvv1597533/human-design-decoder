import React, { useRef } from 'react';
import { AppStep, FileData } from '../types';

interface LandingProps {
  onStart: () => void;
  onFileSelect: (fileData: FileData) => void;
}

const Landing: React.FC<LandingProps> = ({ onStart, onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("檔案大小必須小於 10MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        // Extract base64 part only
        const base64 = result.split(',')[1]; 
        onFileSelect({
          file,
          previewUrl: URL.createObjectURL(file),
          base64: base64,
          mimeType: file.type
        });
        onStart();
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4 text-center max-w-5xl mx-auto py-12">
      
      {/* Hero Section with Warm Gradient Background */}
      <div className="w-full bg-gradient-to-br from-sand-300 to-sand-400 rounded-3xl p-8 md:p-16 shadow-lg mb-12 relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-terracotta-500 opacity-10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

        <div className="relative z-10">
          <h2 className="text-terracotta-700 font-bold tracking-widest text-sm uppercase mb-4">AI 賦能 ・ 深度覺察</h2>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-sm">
            透過系統化的自我探索<br/>
            引領你走向 <span className="relative inline-block px-2">
              <span className="absolute inset-0 bg-terracotta-600/20 -rotate-1 rounded-sm"></span>
              <span className="relative">更有意義</span>
            </span> 的生活道路
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
            上傳你的人類圖 BodyGraph，回答幾個關於你現況的問題。<br className="hidden md:block"/>
            獲得一份專屬的、超過 3,000 字的深度解析報告。
          </p>

          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-terracotta-600 hover:bg-terracotta-700 text-white text-lg font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0l-4 4m4-4v12" /></svg>
            立即上傳人類圖
          </button>
          
          <input 
            ref={fileInputRef}
            type="file" 
            className="hidden" 
            accept="image/png, image/jpeg, image/jpg, application/pdf"
            onChange={handleFileChange}
          />
        </div>
      </div>

      {/* Features Grid - Healing Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-sand-100 flex flex-col items-center">
          <div className="w-16 h-16 bg-sand-100 rounded-full flex items-center justify-center text-terracotta-600 mb-4">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.131A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.2-2.858.59-4.18" /></svg>
          </div>
          <h3 className="font-serif font-bold text-xl text-wood-900 mb-2">無需專業知識</h3>
          <p className="text-gray-600 text-sm">即使不懂人類圖，也能透過白話解析看懂自己的人生設計。</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-sand-100 flex flex-col items-center">
          <div className="w-16 h-16 bg-sand-100 rounded-full flex items-center justify-center text-terracotta-600 mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          </div>
          <h3 className="font-serif font-bold text-xl text-wood-900 mb-2">萬字深度報告</h3>
          <p className="text-gray-600 text-sm">針對您的現況困境，提供 3,000 至 10,000 字的完整策略建議。</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-sand-100 flex flex-col items-center">
          <div className="w-16 h-16 bg-sand-100 rounded-full flex items-center justify-center text-terracotta-600 mb-4">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h3 className="font-serif font-bold text-xl text-wood-900 mb-2">隱私安全保障</h3>
          <p className="text-gray-600 text-sm">您的圖檔與對話不會被儲存。系統僅進行一次性分析。</p>
        </div>
      </div>

    </div>
  );
};

export default Landing;