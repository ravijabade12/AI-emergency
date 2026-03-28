import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface EmergencyAnalysis {
  situation: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  actions: string[];
  emergency_contact: string;
  summary: string;
  blood_required?: boolean;
}

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    situation: {
      type: Type.STRING,
      description: "The type of emergency (e.g., Medical, Accident, Fire, Crime).",
    },
    severity: {
      type: Type.STRING,
      enum: ["Low", "Medium", "High", "Critical"],
      description: "The urgency of the situation.",
    },
    actions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Step-by-step immediate actions to take.",
    },
    emergency_contact: {
      type: Type.STRING,
      description: "The most relevant emergency number or service to call.",
    },
    summary: {
      type: Type.STRING,
      description: "A concise summary of the situation for sharing.",
    },
    blood_required: {
      type: Type.BOOLEAN,
      description: "Whether the situation likely requires blood donation or transfusion (e.g., severe bleeding).",
    },
  },
  required: ["situation", "severity", "actions", "emergency_contact", "summary"],
};

export async function analyzeEmergency(inputText: string): Promise<EmergencyAnalysis> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Analyze the following emergency situation and provide structured guidance:
  
  Input: "${inputText}"
  
  Focus on immediate life-saving actions. Be direct and clear.`;

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      systemInstruction: "You are an expert emergency dispatcher. Your goal is to convert chaotic emergency descriptions into clear, actionable, and structured guidance. For emergency contacts, prefer standard numbers like 108 for medical, 101 for fire, and 100 for police (standard in India) unless the context suggests otherwise. Always respond in valid JSON format.",
      responseMimeType: "application/json",
      responseSchema: responseSchema,
    },
  });

  try {
    const result = JSON.parse(response.text || "{}");
    return result as EmergencyAnalysis;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Failed to analyze the emergency. Please try again or call emergency services immediately.");
  }
}
