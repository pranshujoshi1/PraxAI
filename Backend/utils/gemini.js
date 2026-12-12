import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const getGeminiAPIResponse = async (userMessage) => {
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: userMessage,
        config: {
            systemInstruction:
                "You are a helpful AI tutor. Keep answers simple and clear.",
        },
    });

    return response.text;
};

export default getGeminiAPIResponse;