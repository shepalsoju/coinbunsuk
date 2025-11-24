import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (term: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [term, setTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (term.trim()) {
      onSearch(term);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-12 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
        어떤 코인을 <span className="text-blue-400">분석</span>할까요?
      </h2>
      <p className="text-gray-400 mb-8">
        관심 있는 암호화폐 이름을 입력하면 AI가 실시간 데이터와 뉴스를 기반으로 추세를 분석합니다.
      </p>
      
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
        <div className="relative flex items-center bg-gray-900 rounded-xl border border-gray-700 focus-within:border-blue-500 transition-colors p-1">
          <Search className="ml-4 text-gray-500 w-6 h-6" />
          <input
            type="text"
            className="w-full bg-transparent text-white px-4 py-4 focus:outline-none text-lg placeholder-gray-600"
            placeholder="예: 비트코인, Ethereum, XRP..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !term.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : '분석하기'}
          </button>
        </div>
      </form>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {['비트코인', '이더리움', '솔라나', '리플', '도지코인'].map((coin) => (
          <button
            key={coin}
            onClick={() => {
              setTerm(coin);
              onSearch(coin);
            }}
            disabled={isLoading}
            className="px-4 py-1.5 text-sm bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-full text-gray-300 transition-colors"
          >
            {coin}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;