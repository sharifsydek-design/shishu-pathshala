import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, Difficulty } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-2.5-flash";

export const generateStory = async (topic: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: `শিশুদের জন্য '${topic}' সম্পর্কে একটি ছোট, মজার এবং শিক্ষণীয় গল্প লেখ। গল্পটি ১০-১৫ বাক্যের মধ্যে হতে হবে। ভাষা হতে হবে সহজ বাংলা।`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "দুঃখিত, গল্পটি তৈরি করা যায়নি। আবার চেষ্টা করুন।";
  } catch (error) {
    console.error("Error generating story:", error);
    return "গল্প তৈরির সময় একটি সমস্যা হয়েছে। দয়া করে আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।";
  }
};

export const generateQuiz = async (topic: string, difficulty: Difficulty): Promise<QuizQuestion[]> => {
  try {
    const prompt = `Create a quiz about "${topic}" suitable for children. Difficulty: ${difficulty}. Language: Bengali. Generate 5 questions.`;
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              },
              correctAnswer: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text) as QuizQuestion[];
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
};

export const getChatResponse = async (message: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: modelId,
      history: history,
      config: {
        systemInstruction: "তুমি একজন বন্ধুত্বপূর্ণ এবং জ্ঞানী শিক্ষক। তুমি শিশুদের সাথে সহজ বাংলায় কথা বলো। উত্তরগুলো ছোট এবং সহজবোধ্য হতে হবে। কোনো খারাপ বা অনুপযুক্ত বিষয় নিয়ে কথা বলবে না।",
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text || "আমি বুঝতে পারিনি, আবার বলো?";
  } catch (error) {
    console.error("Chat error:", error);
    return "দুঃখিত, আমি এখন কথা বলতে পারছি না।";
  }
};