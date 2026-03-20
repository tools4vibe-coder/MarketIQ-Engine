
import { GoogleGenAI, Type } from "@google/genai";
import { PERFORMANCE_SYSTEM_PROMPT } from "../constants";
import { AnalysisContext, AnalysisOutput } from "../types";

export const performAnalysis = async (context: AnalysisContext): Promise<AnalysisOutput> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  const prompt = `
    Analyze the following performance marketing data:
    Company Name: ${context.companyName}
    Platform: ${context.platform}
    Industry: ${context.industry}
    Objective: ${context.objective}
    Budget: ${context.budget}
    Additional Context: ${context.additionalContext}
    
    Data Table / Raw Performance:
    ${context.rawDataTable}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        systemInstruction: PERFORMANCE_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            companyName: { type: Type.STRING },
            summary: { type: Type.STRING },
            verdict: { type: Type.STRING },
            keyInsights: { type: Type.ARRAY, items: { type: Type.STRING } },
            problems: { type: Type.ARRAY, items: { type: Type.STRING } },
            actionPlan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timeframe: { type: Type.STRING },
                  action: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  expectedImpact: { type: Type.STRING }
                },
                required: ["timeframe", "action", "reason", "expectedImpact"]
              }
            },
            optimizationLoop: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["companyName", "summary", "verdict", "keyInsights", "problems", "actionPlan", "optimizationLoop"]
        }
      }
    });

    const resultText = response.text || "{}";
    return JSON.parse(resultText);
  } catch (error) {
    console.error("Analysis Error:", error);
    throw new Error("Failed to analyze marketing data. Please check your data format and try again.");
  }
};
