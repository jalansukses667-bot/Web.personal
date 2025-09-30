
import { GoogleGenAI } from "@google/genai";
import type { AspectRatio } from "../types";

export const generateImagesWithPrompt = async (
  apiKey: string,
  prompt: string,
  numberOfImages: number,
  aspectRatio: AspectRatio
): Promise<string[]> => {
  if (!apiKey) throw new Error("API Key is required.");
  
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt: prompt,
    config: {
      numberOfImages: numberOfImages,
      outputMimeType: 'image/jpeg',
      aspectRatio: aspectRatio,
    },
  });

  if (!response.generatedImages || response.generatedImages.length === 0) {
    throw new Error("Image generation failed, no images were returned.");
  }

  return response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
};
