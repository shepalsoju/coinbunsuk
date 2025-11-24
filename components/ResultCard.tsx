import React from 'react';
import { CoinAnalysis, GroundingSource } from '../types';
import AnalysisChart from './AnalysisChart';
import { TrendingUp, TrendingDown, Minus, ShieldCheck, Target, ExternalLink } from 'lucide-react';

interface ResultCardProps {
  data: CoinAnalysis;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const isBullish = data.trend === 'Bullish';
  const isBearish = data.trend === 'Bearish';
  
  const TrendIcon = isBullish ? TrendingUp : isBearish ? TrendingDown : Minus;
  const trendColor = isBullish ? 'text-green-500' : isBearish ? 'text-red-500' : 'text-gray-400';
  const bgTrend = isBullish ? 'bg-green-500/10 border-green-500/30' : isBearish ? 'bg-red-500/10 border-red-500/30' : 'bg-gray-500/10 border-gray-500/30';

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in-up pb-12">
      {/* Header Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-crypto-card border border-gray-700 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-3xl font-bold text-white">{data.name}</h2>
              <span className="text-lg text-gray-400 font-mono">{data.symbol}</span>
            </div>
            <div className={`px-4 py-2 rounded-full border flex items-center gap-2 ${bgTrend}`}>
              <TrendIcon className={`w-5 h-5 ${trendColor}`} />
              <span className={`font-bold ${trendColor}`}>{data.trend}</span>
            </div>
          </div>
          
          <div className="mt-6">
            <p className="text-sm text-gray-400 mb-1">현재 가격 (실시간 추정)</p>
            <p className="text-4xl font-bold text-white tracking-tight">{data.currentPrice}</p>
          </div>

          <div className="mt-6 flex items-center gap-3">
             <div className="flex-1 bg-gray-800 rounded-full h-2.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full ${isBullish ? 'bg-green-500' : isBearish ? 'bg-red-500' : 'bg-gray-400'}`} 
                  style={{ width: `${data.confidenceScore}%` }}
                ></div>
             </div>
             <span className="text-sm font-medium text-gray-300">{data.confidenceScore}% 신뢰도</span>
          </div>
        </div>

        <div className="bg-crypto-card border border-gray-700 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
                주요 레벨
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                  <span className="text-gray-400 text-sm">저항선 (Resistance)</span>
                  <span className="text-red-400 font-mono font-medium">{data.keyResistance}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg border border-gray-700">
                  <span className="text-gray-400 text-sm">지지선 (Support)</span>
                  <span className="text-green-400 font-mono font-medium">{data.keySupport}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
               <h3 className="text-sm text-gray-400 mb-2">AI 요약</h3>
               <p className="text-white font-medium leading-relaxed">"{data.summary}"</p>
            </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-crypto-card border border-gray-700 rounded-2xl p-6 shadow-xl mb-6">
        <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          7일 예상 추세 (시뮬레이션)
        </h3>
        <p className="text-xs text-gray-500 mb-4">*AI가 현재 모멘텀을 기반으로 생성한 예측 시나리오입니다.</p>
        <AnalysisChart data={data.projection} trend={data.trend} />
      </div>

      {/* Reasoning Section */}
      <div className="bg-crypto-card border border-gray-700 rounded-2xl p-6 shadow-xl mb-6">
        <h3 className="text-xl font-semibold text-white mb-4">상세 분석 & 근거</h3>
        <p className="text-gray-300 leading-7 whitespace-pre-line">
          {data.reasoning}
        </p>
      </div>

      {/* Grounding Sources */}
      {data.sources && data.sources.length > 0 && (
        <div className="mt-8">
           <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">참고 자료 (Google Search)</h4>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
             {data.sources.map((source, idx) => (
               <a 
                key={idx} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 rounded-lg transition-colors group"
               >
                 <span className="text-sm text-blue-400 truncate pr-4 group-hover:text-blue-300">{source.title}</span>
                 <ExternalLink className="w-3 h-3 text-gray-500 flex-shrink-0" />
               </a>
             ))}
           </div>
        </div>
      )}
      
      <div className="mt-12 text-center">
        <p className="text-xs text-gray-600">
          면책 조항: 이 서비스는 AI(Gemini)를 이용한 정보 제공 목적의 서비스입니다. 
          재정적 조언이 아니며, 투자의 책임은 전적으로 사용자에게 있습니다.
        </p>
      </div>
    </div>
  );
};

export default ResultCard;