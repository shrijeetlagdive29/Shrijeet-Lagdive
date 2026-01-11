import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ChartDataPoint, MarketIndex, TradingSignal } from "../types";

// Initialize Gemini Client
// @ts-ignore - process is defined by the bundler environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const FALLBACK_INDICES: MarketIndex[] = [
  { name: "S&P 500", symbol: "GSPC", price: "$5,234.18", change: "+12.40", percentChange: "+0.24%", isPositive: true },
  { name: "Dow Jones", symbol: "DJI", price: "39,087.38", change: "-15.50", percentChange: "-0.04%", isPositive: false },
  { name: "NASDAQ", symbol: "IXIC", price: "16,332.66", change: "+188.50", percentChange: "+1.14%", isPositive: true },
  { name: "Bitcoin", symbol: "BTC-USD", price: "$68,500.00", change: "+1,200.00", percentChange: "+1.80%", isPositive: true },
];

export const getMarketIndices = async (): Promise<MarketIndex[]> => {
  // Use Flash for periodic background tasks to avoid hitting rate limits on Pro
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Find current price, change, % change for:
    1. S&P 500 (GSPC)
    2. Dow Jones (DJI)
    3. NASDAQ (IXIC)
    4. Bitcoin (BTC-USD)

    Return JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              symbol: { type: Type.STRING },
              price: { type: Type.STRING },
              change: { type: Type.STRING },
              percentChange: { type: Type.STRING },
              isPositive: { type: Type.BOOLEAN },
            },
            required: ["name", "symbol", "price", "change", "percentChange", "isPositive"],
          },
        },
        // Optimization: 0 thinking budget for background task to maximize speed
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    const jsonText = response.text;
    if (!jsonText) return FALLBACK_INDICES;
    
    return JSON.parse(jsonText) as MarketIndex[];
  } catch (error) {
    console.error("Gemini Market Ticker Error:", error);
    return FALLBACK_INDICES;
  }
};

export const analyzeStock = async (query: string): Promise<AnalysisResult> => {
  // Optimization: Switch from Pro to Flash for speed
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze: "${query}".
    
    Structure as a CONCISE financial brief in Markdown.
    Include:
    1. Current Standing
    2. Key Catalysts
    3. Technicals
    4. Risks
    5. Prediction

    CRITICAL INSTRUCTION:
    End with two metadata blocks on new lines:
    
    |||SIGNAL:{"action": "BUY", "target": "$150.00", "stopLoss": "$135.00", "timeframe": "2 Weeks"}|||
    (Action: BUY/SELL/HOLD).

    |||SENTIMENT:BULLISH|CONFIDENCE:85|||
    (Sentiment: BULLISH/BEARISH/NEUTRAL).
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.4,
        // Optimization: Disable thinking for maximum speed
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    const fullText = response.text || "No analysis available.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Parse Sentiment Metadata
    let sentiment: AnalysisResult['sentiment'] = 'NEUTRAL';
    let confidence = 50;
    const sentimentRegex = /\|\|\|SENTIMENT:(BULLISH|BEARISH|NEUTRAL)\|CONFIDENCE:(\d+)\|\|\|/;
    const sentimentMatch = fullText.match(sentimentRegex);
    if (sentimentMatch) {
      sentiment = sentimentMatch[1] as AnalysisResult['sentiment'];
      confidence = parseInt(sentimentMatch[2], 10);
    }

    // Parse Signal Metadata
    let signal: TradingSignal | undefined;
    const signalRegex = /\|\|\|SIGNAL:(\{.*?\})\|\|\|/;
    const signalMatch = fullText.match(signalRegex);
    if (signalMatch) {
      try {
        signal = JSON.parse(signalMatch[1]);
      } catch (e) {
        console.error("Failed to parse signal JSON", e);
      }
    }

    // Clean the metadata from the displayed text
    const cleanText = fullText
      .replace(sentimentRegex, '')
      .replace(signalRegex, '')
      .trim();

    return {
      text: cleanText,
      groundingChunks: groundingChunks as any[], 
      sentiment,
      confidence,
      signal
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze stock data.");
  }
};

export const generatePredictionChart = async (query: string, sentiment: string, currentContext: string): Promise<ChartDataPoint[]> => {
  const model = "gemini-3-flash-preview";

  // Optimization: Reduce context size passed to model
  const prompt = `
    Context: "${query}" is ${sentiment}.
    Summary: ${currentContext.slice(0, 1500)}...
    
    Generate 30-day predicted price JSON array.
    Trend: Match ${sentiment}.
    Add volatility.
    
    Return ONLY JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              day: { type: Type.STRING },
              price: { type: Type.NUMBER },
              low: { type: Type.NUMBER },
              high: { type: Type.NUMBER },
            },
            required: ["day", "price", "low", "high"],
          },
        },
        // Optimization: Disable thinking
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    
    return JSON.parse(jsonText) as ChartDataPoint[];
  } catch (error) {
    console.error("Gemini Chart Error:", error);
    return [];
  }
};