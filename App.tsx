
import React, { useState, useCallback } from 'react';
import { InputPanel } from './components/InputPanel';
import { ResultPanel } from './components/ResultPanel';
import type { GenerationConfig } from './types';
import { generateImagesWithPrompt } from './services/geminiService';

function App() {
  const [config, setConfig] = useState<GenerationConfig>({
    apiKey: '',
    prompt: '',
    negativePrompt: '',
    aspectRatio: '1:1',
    numberOfImages: 1,
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const handleConfigChange = useCallback((newConfig: Partial<GenerationConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  }, []);

  const handleGenerate = async () => {
    if (!config.apiKey || !config.prompt) {
      setError("API Key and Prompt are required.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const fullPrompt = config.negativePrompt 
        ? `${config.prompt}, avoid ${config.negativePrompt}` 
        : config.prompt;

      const images = await generateImagesWithPrompt(
        config.apiKey,
        fullPrompt,
        config.numberOfImages,
        config.aspectRatio
      );
      
      setGeneratedImages(images);
    } catch (e: any) {
      console.error(e);
      setError(e.message || "An unknown error occurred during image generation.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen container mx-auto p-4 md:p-8">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
          Gemini Image Generator
        </h1>
        <p className="text-gray-400 mt-2">Create stunning visuals from text with the power of AI</p>
      </header>
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <InputPanel
          config={config}
          onConfigChange={handleConfigChange}
          onGenerate={handleGenerate}
          isLoading={isLoading}
        />
        <ResultPanel
          images={generatedImages}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  );
}

export default App;
