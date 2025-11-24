import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ResultCard from './components/ResultCard';
import { analyzeCoinTrend } from './services/geminiService';
import { AnalysisStatus, CoinAnalysis } from './types';
import { AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<CoinAnalysis | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSearch = async (term: string) => {
    setStatus(AnalysisStatus.LOADING);
    setResult(null);
    setErrorMsg('');

    try {
      const data = await analyzeCoinTrend(term);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(AnalysisStatus.ERROR);
      setErrorMsg('분석 중 오류가 발생했습니다. 다시 시도해주세요.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 w-full px-4 md:px-8 py-8 overflow-y-auto">
        {status === AnalysisStatus.IDLE && (
           <div className="flex flex-col items-center justify-center min-h-[60vh]">
             <SearchBar onSearch={handleSearch} isLoading={false} />
           </div>
        )}

        {status === AnalysisStatus.LOADING && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fade-in">
             <div className="relative">
               <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
               <div className="absolute top-0 left-0 w-16 h-16 border-4 border-purple-500/30 border-b-purple-500 rounded-full animate-spin-reverse" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
             </div>
             <p className="mt-8 text-xl font-medium text-white animate-pulse">시장 데이터 분석 중...</p>
             <p className="mt-2 text-sm text-gray-400">Google Search로 최신 뉴스를 가져오고 있습니다.</p>
          </div>
        )}

        {status === AnalysisStatus.SUCCESS && result && (
          <>
             <div className="mb-8 flex justify-center">
                <button 
                  onClick={() => setStatus(AnalysisStatus.IDLE)}
                  className="text-sm text-gray-400 hover:text-white underline"
                >
                  다른 코인 검색하기
                </button>
             </div>
             <ResultCard data={result} />
          </>
        )}

        {status === AnalysisStatus.ERROR && (
           <div className="flex flex-col items-center justify-center min-h-[50vh]">
             <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-xl text-center max-w-md">
               <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
               <h3 className="text-xl font-bold text-white mb-2">오류 발생</h3>
               <p className="text-gray-300 mb-6">{errorMsg}</p>
               <button 
                 onClick={() => setStatus(AnalysisStatus.IDLE)}
                 className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg transition-colors"
               >
                 다시 시도
               </button>
             </div>
           </div>
        )}
      </main>
    </div>
  );
};

export default App;