import React from 'react';
import { TrendingUp, Activity } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 md:px-8 flex items-center justify-between border-b border-gray-800 bg-crypto-dark/50 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="bg-gradient-to-tr from-blue-500 to-purple-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
          <Activity className="text-white w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          CryptoSight AI
        </h1>
      </div>
      <div className="flex items-center gap-4 text-sm text-gray-400">
        <span className="hidden md:inline">Powered by Gemini 2.5</span>
        <a href="#" className="hover:text-white transition-colors">
          <TrendingUp className="w-5 h-5" />
        </a>
      </div>
    </header>
  );
};

export default Header;