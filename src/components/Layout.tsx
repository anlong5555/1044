import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="glass px-5 py-4 sticky top-0 z-50 flex items-center justify-between shadow-sm">
      <div>
        <Link to="/" className="flex flex-col">
          <span className="text-primary font-serif text-xl font-black tracking-tight leading-none">
            SNICKERS <span className="text-gold">×</span> DOVE
          </span>
          <span className="text-[10px] text-text-light font-bold tracking-[0.2em] uppercase mt-1">
            Live Selection Manual
          </span>
        </Link>
      </div>
      <Link 
        to="/brand-story" 
        className="text-xs font-bold px-5 py-2.5 bg-primary text-white hover:bg-primary-light rounded-full transition-all shadow-md hover:shadow-lg flex items-center gap-2 active:scale-95"
      >
        <BookOpen size={14} />
        品牌故事
      </Link>
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white/40 text-center text-[10px] md:text-xs p-10 mt-12 border-t border-white/5">
      <div className="max-w-xl mx-auto space-y-4">
        <div className="flex justify-center gap-4 opacity-50">
          <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
          <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
        </div>
        <p className="font-medium tracking-wide">
          📦 官方保障：运费险 · 7天无理由退换 · 48h上海发货
        </p>
        <p className="text-white/20 uppercase tracking-[0.3em]">
          Internal Selection Only • Confidential
        </p>
      </div>
    </footer>
  );
};
