import React from 'react';
import { BrickWall } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-default">
          <div className="bg-gradient-to-br from-brick-500 to-brick-700 p-2.5 rounded-lg text-white shadow-md group-hover:shadow-lg transition-shadow">
            <BrickWall size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-none tracking-tight">Maiyuri</h1>
            <p className="text-[10px] text-brick-600 font-bold tracking-[0.15em] mt-1">INTERLOCK BRICKS</p>
          </div>
        </div>
        <div className="hidden sm:block">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 border border-gray-100 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            <span className="text-xs font-medium text-gray-600">
              System Online
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;