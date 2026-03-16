import { GoogleGenAI, Type } from "@google/genai";
import { ThumbnailIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const schema = {
  type: Type.OBJECT,
  properties: {
    textOptions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "5 short, punchy thumbnail text options (2-4 words each).",
    },
    visualConcept: {
      type: Type.STRING,
      description: "A single short sentence describing the visual idea.",
    },
    colorPalette: {
      type: Type.OBJECT,
      properties: {
        primary: { type: Type.STRING, description: "Hex code" },
        secondary: { type: Type.STRING, description: "Hex code" },
        accent: { type: Type.STRING, description: "Hex code" },
        description: { type: Type.STRING, description: "Why this palette works" },
      },
      required: ["primary", "secondary", "accent", "description"],
    },
    proTip: {
      type: Type.STRING,
      description: "One short sentence of expert growth advice.",
    },
  },
  required: ["textOptions", "visualConcept", "colorPalette", "proTip"],
};

export async function generateThumbnailIdea(videoTitle: string): Promise<ThumbnailIdea> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are a YouTube growth expert. Generate thumbnail ideas for the following video title: "${videoTitle}".
    
    Rules:
    - Thumbnail text must be 2–4 words only.
    - Use strong emotional words (Shocking, Secret, Finally, Warning).
    - Make it curiosity driven.
    - Visual idea should be 1 short sentence.
    - Pro tip should be 1 short sentence.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  if (!response.text) {
    throw new Error("No response from AI");
  }

  return JSON.parse(response.text) as ThumbnailIdea;
}
