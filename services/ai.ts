import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult, CasePriority } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCase = async (
  description: string,
  selectedType: string,
  clientUrgency: string,
  state: string
): Promise<AIAnalysisResult> => {
  try {
    const prompt = `
      You are a legal intake assistant for a top-tier law firm. Analyze this new client submission.
      
      Client Input:
      - Description: "${description}"
      - Selected Type: "${selectedType}"
      - Client Claimed Urgency: "${clientUrgency}"
      - State: "${state}"

      Your Task:
      1. Create a professional 1-sentence summary of the case.
      2. Assign a realistic priority (Low, Medium, High, Critical) based on legal urgency (e.g., statute of limitations, physical danger, court deadlines), not just what the client feels.
      3. Classify the Case Category accurately (e.g., Personal Injury, Family Law, Corporate, Criminal Defense).
      4. Provide a brief 1-sentence internal analysis on why you chose this priority.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            priority: { type: Type.STRING, enum: Object.values(CasePriority) },
            category: { type: Type.STRING },
            analysis: { type: Type.STRING },
          },
          required: ["summary", "priority", "category", "analysis"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AIAnalysisResult;

  } catch (error) {
    console.error("AI Analysis failed:", error);
    // Fallback for demo purposes if API fails or key is missing
    return {
      summary: `Client reported: ${description.substring(0, 50)}...`,
      priority: CasePriority.MEDIUM,
      category: selectedType,
      analysis: "Automated analysis unavailable. Defaulting to medium priority."
    };
  }
};