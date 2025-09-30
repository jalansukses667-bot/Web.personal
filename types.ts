
export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3';

export interface GenerationConfig {
  apiKey: string;
  prompt: string;
  negativePrompt: string;
  aspectRatio: AspectRatio;
  numberOfImages: number;
}
