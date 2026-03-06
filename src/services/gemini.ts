import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getStockPrediction(symbol: string, context?: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the stock ${symbol}. ${context ? `Context: ${context}` : ""} 
    Provide a technical outlook, potential risks, and a 3-month prediction. 
    Format the response in Markdown. Be professional and data-driven.`,
    config: {
      temperature: 0.7,
      tools: [{ googleSearch: {} }],
    }
  });
  
  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.map(chunk => chunk.web)
    .filter(Boolean) || [];

  return {
    text: response.text,
    sources: sources as { uri: string; title: string }[]
  };
}

export async function getMarketSummary() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Provide a concise summary of current global market trends and top 3 sectors to watch today. Use bullet points.",
    config: {
      temperature: 0.5,
      tools: [{ googleSearch: {} }],
    }
  });

  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.map(chunk => chunk.web)
    .filter(Boolean) || [];

  return {
    text: response.text,
    sources: sources as { uri: string; title: string }[]
  };
}
