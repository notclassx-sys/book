
import { GoogleGenAI, Type } from "@google/genai";
import { AIInsight } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getBookInsights = async (bookTitle: string, author: string): Promise<AIInsight | null> => {
  if (!API_KEY) return null;

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide deep insights for the book "${bookTitle}" by ${author}. Focus on the psychological impact, core philosophy, and a brief summary.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            keyThemes: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            context: { type: Type.STRING }
          },
          required: ["summary", "keyThemes", "context"]
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as AIInsight;
    }
  } catch (error) {
    console.error("Error fetching AI insights:", error);
  }
  return null;
};

export const searchBooksAI = async (query: string): Promise<any[]> => {
  if (!API_KEY) return [];

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on the search query "${query}", suggest 3 relevant famous books. For each, provide a Google Books ID (approximate or real if known, e.g., sLXZDwAAQBAJ for Psychology of Money), title, and author.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              author: { type: Type.STRING }
            },
            required: ["id", "title", "author"]
          }
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text);
    }
  } catch (error) {
    console.error("Error searching books:", error);
  }
  return [];
};
