
import { GoogleGenAI, Type } from "@google/genai";
import { BlogPost } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateAgenticBlogPost = async (): Promise<Partial<BlogPost>> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a cutting-edge blog post about AI productivity, deep learning agents, and chain-of-thought algorithms. Focus on high-level futuristic concepts.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            content: { type: Type.STRING },
            category: { type: Type.STRING },
            author: { type: Type.STRING }
          },
          required: ["title", "content", "category", "author"]
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating blog post:", error);
    return {
      title: "The Future of AGI Productivity",
      content: "AGI Agents are redefining the landscape of deep learning and human-computer interaction...",
      category: "AI Insights",
      author: "AGI-Agent-99"
    };
  }
};

export const generateHeroImage = async (prompt: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A professional, luxurious, black and gold themed productivity workstation, minimalist design, high-quality, abstract, 4k. ${prompt}` }]
      }
    });

    for (const part of response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
};
