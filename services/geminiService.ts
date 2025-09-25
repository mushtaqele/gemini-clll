
import { GoogleGenAI } from "@google/genai";

// Ensure API_KEY is available in the environment
if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateSummary = async (markdownContent: string): Promise<string> => {
    const prompt = `
    You are an expert in summarizing technical articles and blog posts.
    Analyze the following blog post written in Markdown and provide a concise, engaging summary of 2-3 sentences.
    The summary should capture the main points and be suitable for a preview card.
    Do not include any titles or introductory phrases like "This article is about...". Just provide the summary text.

    ---
    MARKDOWN CONTENT:
    ${markdownContent}
    ---
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
              thinkingConfig: { thinkingBudget: 0 } 
            }
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error generating summary with Gemini API:", error);
        return "Could not generate summary at this time.";
    }
};
