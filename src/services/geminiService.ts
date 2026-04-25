import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface AnalysisResult {
  score: number;
  verdict: 'Trusted' | 'Questionable' | 'Unreliable';
  reasoning: string;
  bias: string;
  clickbait: boolean;
  factCheckPoints: string[];
}

export async function analyzeArticle(content: string): Promise<AnalysisResult> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("API Key is missing. Please configure it in the Secrets panel.");
  }

  const prompt = `Analyze the following news article text for credibility and potential misinformation. 
  Article Content: "${content}"
  
  Provide a detailed evaluation in JSON format.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { 
              type: Type.NUMBER, 
              description: "A credibility score from 0 (very likely fake) to 100 (highly reliable)." 
            },
            verdict: { 
              type: Type.STRING, 
              enum: ["Trusted", "Questionable", "Unreliable"],
              description: "Short categorical verdict."
            },
            reasoning: { 
              type: Type.STRING, 
              description: "Explain why this score was given." 
            },
            bias: { 
              type: Type.STRING, 
              description: "Identification of any political or commercial bias." 
            },
            clickbait: { 
              type: Type.BOOLEAN, 
              description: "Is the headline/writing style characteristic of clickbait?" 
            },
            factCheckPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Specific claims that should be verified."
            }
          },
          required: ["score", "verdict", "reasoning", "bias", "clickbait", "factCheckPoints"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
}
