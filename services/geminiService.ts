import { GoogleGenAI, Type } from "@google/genai";
import { QuizItem } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateQuiz(subject: string, topic: string, numQuestions: string): Promise<QuizItem[]> {
  const prompt = `
    請你扮演一位專業的${subject}老師，針對國中會考複習，為以下主題生成一份包含${numQuestions}個問題的選擇題測驗：
    主題：${topic}

    請嚴格遵循以下 JSON 格式輸出，不要包含任何 JSON 格式以外的文字或標記。
    每個問題物件需包含 "question" (題目), "options" (一個包含四個選項字串的陣列), "answer" (正確答案的字串), 和 "explanation" (詳解)。
    `;

  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        "question": { "type": Type.STRING },
        "options": {
          "type": Type.ARRAY,
          "items": { "type": Type.STRING }
        },
        "answer": { "type": Type.STRING },
        "explanation": { "type": Type.STRING }
      },
      required: ["question", "options", "answer", "explanation"]
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (error instanceof Error) {
        throw new Error(`API 請求失敗: ${error.message}`);
    }
    throw new Error("An unknown error occurred during API request.");
  }
}
