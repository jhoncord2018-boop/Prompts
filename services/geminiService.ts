import { GoogleGenAI, ChatSession, GenerativeModel } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

let aiInstance: GoogleGenAI | null = null;
let modelInstance: GenerativeModel | null = null;
let chatSession: ChatSession | null = null;

export const initializeGemini = (apiKey: string) => {
  aiInstance = new GoogleGenAI({ apiKey });
  // Using gemini-2.5-flash for speed and efficiency in this interactive context
  chatSession = aiInstance.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7, // Slightly creative but grounded
    }
  });
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!chatSession) {
    throw new Error("Gemini session not initialized. Please provide an API key.");
  }
  
  try {
    const result = await chatSession.sendMessage({ message });
    return result.text || "";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to communicate with the Architect.");
  }
};

export const isGeminiInitialized = (): boolean => {
  return !!chatSession;
};