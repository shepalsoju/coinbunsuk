import { GoogleGenAI } from "@google/genai";
import { CoinAnalysis, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCoinTrend = async (coinName: string): Promise<CoinAnalysis> => {
  const modelId = "gemini-2.5-flash"; // Using 2.5 Flash for speed and search capabilities

  const prompt = `
    당신은 세계적인 가상화폐 전문 분석가입니다.
    사용자가 요청한 코인: "${coinName}"

    다음 작업을 수행하세요:
    1. Google Search를 사용하여 "${coinName}"의 현재 가격, 최신 뉴스, 시장 심리, 기술적 분석 지표를 검색하세요.
    2. 검색된 정보를 바탕으로 향후 일주일간의 추세를 예측하고 분석하세요.
    3. 결과는 반드시 아래 JSON 형식으로만 출력하세요. JSON은 Markdown 코드 블록(\`\`\`json ... \`\`\`) 안에 있어야 합니다.

    JSON 구조:
    {
      "symbol": "코인 심볼 (예: BTC)",
      "name": "코인 이름 (예: Bitcoin)",
      "currentPrice": "현재 가격 (화폐 단위 포함)",
      "trend": "Bullish" 또는 "Bearish" 또는 "Neutral",
      "confidenceScore": 0에서 100 사이의 숫자 (신뢰도),
      "summary": "한 줄 요약 (한국어)",
      "reasoning": "상세 분석 내용. 뉴스, 기술적 지표 등을 포함하여 3-4 문장으로 작성 (한국어)",
      "keySupport": "주요 지지선 가격",
      "keyResistance": "주요 저항선 가격",
      "projection": [
        { "day": "Day 1", "price": 숫자 },
        { "day": "Day 2", "price": 숫자 },
        { "day": "Day 3", "price": 숫자 },
        { "day": "Day 4", "price": 숫자 },
        { "day": "Day 5", "price": 숫자 },
        { "day": "Day 6", "price": 숫자 },
        { "day": "Day 7", "price": 숫자 }
      ]
    }

    projection 배열의 데이터는 현재 가격과 당신의 분석(trend)을 바탕으로 시뮬레이션된 7일간의 예상 가격 흐름입니다.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    
    // Extract JSON from Markdown code block
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
    
    if (!jsonMatch) {
      console.error("Raw response:", text);
      throw new Error("Failed to parse analysis data from Gemini response.");
    }

    const jsonString = jsonMatch[1];
    const data = JSON.parse(jsonString) as CoinAnalysis;

    // Extract grounding metadata (sources)
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = chunks
      .map((chunk: any) => chunk.web)
      .filter((web: any) => web && web.uri && web.title)
      .map((web: any) => ({ title: web.title, uri: web.uri }));

    return { ...data, sources };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};