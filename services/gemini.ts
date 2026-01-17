
import { GoogleGenAI } from "@google/genai";

// Fix: Always initialize GoogleGenAI with apiKey directly and access .text as a property. Added thinkingBudget: 0 when maxOutputTokens is set to avoid empty responses on Gemini 3 models.
export const getEncouragement = async (isCorrect: boolean, score: number) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = isCorrect 
    ? `A Primary 3 student just got a question correct! Their current score is ${score}. Give a short, super enthusiastic encouraging sentence in English for a 8-year-old.` 
    : `A Primary 3 student just missed a question. Give a kind, encouraging sentence telling them it's okay to try again, in simple English for a 8-year-old.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a friendly cartoon owl teacher for kids.",
        maxOutputTokens: 50,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // Fix: Access response.text property directly (not as a method)
    return response.text?.trim() || (isCorrect ? "Great job!" : "Keep trying!");
  } catch (error) {
    return isCorrect ? "Fantastic!" : "Don't give up!";
  }
};

// Fix: Follow guidelines for response extraction and disable thinking budget for low-latency simple text tasks.
export const getGrammarHint = async (question: string, error: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `A Primary 3 student is confused by this question: "${question}". They answered "${error}". Explain the grammar rule in 1 simple sentence for a child.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful school tutor. Use very simple English words.",
        maxOutputTokens: 100,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    // Fix: Access response.text property directly
    return response.text?.trim() || "Think about the rule we learned!";
  } catch (error) {
    return "Check your grammar rules again!";
  }
};
