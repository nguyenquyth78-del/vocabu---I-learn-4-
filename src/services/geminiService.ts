import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function explainWord(word: string, context?: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a friendly English teacher. Explain the word "${word}" in a simple way for an English learner.
      ${context ? `Mention its usage in this context: "${context}".` : ''}
      Provide:
      1. A simple definition.
      2. 2-3 common synonyms.
      3. A fun fact or a common mistake to avoid.
      Keep it brief and encouraging. Use valid markdown formatting.`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I couldn't get an explanation right now. Please try again later!";
  }
}
