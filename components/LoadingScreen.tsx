import React, { useEffect, useState } from 'react';

const MESSAGES = [
  "正在連結您的量子藍圖...",
  "分析能量中心的運作機制...",
  "解讀您的人生策略與內在權威...",
  "整合您的人生循環模式...",
  "正在為您下載宇宙訊息...",
  "正在撰寫您的專屬人生使用說明書...",
  "即將完成..."
];

const LoadingScreen: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Cycle messages
    const msgInterval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % MESSAGES.length);
    }, 4000);

    // Fake progress bar
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return 95;
        // Slow down as we get higher
        const increment = Math.max(0.5, (100 - prev) / 50);
        return prev + increment;
      });
    }, 200);

    return () => {
      clearInterval(msgInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-cream/95 backdrop-blur-xl z-50 flex flex-col items-center justify-center p-8">
      <div className="relative w-32 h-32 mb-10">
        <div className="absolute inset-0 rounded-full border-4 border-sand-200"></div>
        <div className="absolute inset-0 rounded-full border-4 border-terracotta-500 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
           <span className="text-xl font-serif font-bold text-terracotta-700">{Math.round(progress)}%</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-serif font-bold text-wood-900 mb-4 animate-pulse text-center">
        {MESSAGES[messageIndex]}
      </h3>
      <p className="text-gray-500 text-center max-w-md leading-relaxed">
        這需要進行複雜的 AI 推理與整合。<br/>可能需要 30 到 60 秒的時間來生成這份萬字報告。
      </p>
      
      <div className="w-full max-w-md h-2 bg-sand-200 rounded-full mt-10 overflow-hidden">
        <div 
          className="h-full bg-terracotta-500 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
};

export default LoadingScreen;