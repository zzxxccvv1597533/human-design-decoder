import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 md:px-8 flex justify-between items-center bg-cream/80 backdrop-blur-md sticky top-0 z-50 border-b border-sand-200">
      <div className="flex items-center gap-3">
        {/* Flower of Life style logo icon */}
        <div className="w-10 h-10 rounded-full border border-terracotta-500 flex items-center justify-center text-terracotta-600">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
            <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10z" strokeOpacity="0.5"/>
            <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
          </svg>
        </div>
        <div>
           <h1 className="text-xl font-serif font-bold text-wood-900 tracking-wide">Human Design</h1>
           <p className="text-xs text-terracotta-600 tracking-widest font-sans uppercase">深度解析實驗室</p>
        </div>
      </div>
      <nav className="hidden md:flex gap-8 text-sm font-medium text-wood-800">
        <a href="#" className="hover:text-terracotta-600 transition-colors">如何運作</a>
        <a href="#" className="hover:text-terracotta-600 transition-colors">隱私權政策</a>
        <a href="#" className="hover:text-terracotta-600 transition-colors">關於我們</a>
      </nav>
    </header>
  );
};

export default Header;