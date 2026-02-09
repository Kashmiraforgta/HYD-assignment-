
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { UtilityEvent, UtilityCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const fetchAndProcessUtilityNews = async (region: string = "India"): Promise<UtilityEvent[]> => {
  // 1. Search for latest news using Google Search Grounding
  const searchQuery = `Current utility issues, power outages, water supply problems, or major logistics disruptions in ${region} in the last 7 days. Provide detailed summaries.`;
  
  const searchResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: searchQuery,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const rawContent = searchResponse.text;
  if (!rawContent) return [];

  // 2. Extract structured data from search results
  const extractionPrompt = `
    Based on the following news text, extract a list of specific utility-related events.
    For each event, identify the category (power_outage, water_issue, logistics_delay, infrastructure_failure), 
    the location (city and state in ${region}), and provide a concise summary.
    
    Text: ${rawContent}
  `;

  const extractionResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: extractionPrompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            date: { type: Type.STRING, description: "ISO date format if possible" },
            category: { 
              type: Type.STRING, 
              enum: ['power_outage', 'water_issue', 'logistics_delay', 'infrastructure_failure', 'other'] 
            },
            city: { type: Type.STRING },
            state: { type: Type.STRING },
            lat: { type: Type.NUMBER },
            lng: { type: Type.NUMBER },
            source: { type: Type.STRING },
          },
          required: ["title", "summary", "category", "city", "state"]
        }
      }
    }
  });

  try {
    const eventsData = JSON.parse(extractionResponse.text);
    return eventsData.map((item: any, index: number) => ({
      id: `evt-${Date.now()}-${index}`,
      title: item.title,
      summary: item.summary,
      fullText: item.summary,
      date: item.date || new Date().toISOString(),
      category: item.category as UtilityCategory,
      location: {
        city: item.city,
        state: item.state,
        lat: item.lat || 0,
        lng: item.lng || 0
      },
      source: item.source || "News Report",
      sourceUrl: "#"
    }));
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    return [];
  }
};
