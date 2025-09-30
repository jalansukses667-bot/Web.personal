
import React from 'react';
import type { GenerationConfig, AspectRatio } from '../types';

interface InputPanelProps {
  config: GenerationConfig;
  onConfigChange: (newConfig: Partial<GenerationConfig>) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const InputPanel: React.FC<InputPanelProps> = ({ config, onConfigChange, onGenerate, isLoading }) => {

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-6">
      <div className="space-y-2">
        <label htmlFor="apiKey" className="block text-sm font-medium text-gray-300">
          Gemini API Key <span className="text-red-500">*</span>
        </label>
        <input
          id="apiKey"
          type="password"
          value={config.apiKey}
          onChange={(e) => onConfigChange({ apiKey: e.target.value })}
          placeholder="Enter your API Key here"
          className="w-full bg-gray-700 border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:ring-yellow-500 focus:border-yellow-500"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300">
          Prompt <span className="text-red-500">*</span>
        </label>
        <textarea
          id="prompt"
          rows={4}
          value={config.prompt}
          onChange={(e) => onConfigChange({ prompt: e.target.value })}
          placeholder="e.g., A majestic golden dragon flying over a futuristic cyberpunk city"
          className="w-full bg-gray-700 border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:ring-yellow-500 focus:border-yellow-500"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="negativePrompt" className="block text-sm font-medium text-gray-300">
          Negative Prompt (Optional)
        </label>
        <textarea
          id="negativePrompt"
          rows={2}
          value={config.negativePrompt}
          onChange={(e) => onConfigChange({ negativePrompt: e.target.value })}
          placeholder="e.g., blurry, low quality, watermark, text"
          className="w-full bg-gray-700 border-gray-600 rounded-md px-3 py-2 text-white placeholder-gray-400 focus:ring-yellow-500 focus:border-yellow-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="aspectRatio" className="block text-sm font-medium text-gray-300">
            Aspect Ratio
          </label>
          <select
            id="aspectRatio"
            value={config.aspectRatio}
            onChange={(e) => onConfigChange({ aspectRatio: e.target.value as AspectRatio })}
            className="w-full bg-gray-700 border-gray-600 rounded-md px-3 py-2 text-white focus:ring-yellow-500 focus:border-yellow-500"
          >
            <option>1:1</option>
            <option>16:9</option>
            <option>9:16</option>
            <option>4:3</option>
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="numberOfImages" className="block text-sm font-medium text-gray-300">
            Number of Images
          </label>
          <input
            id="numberOfImages"
            type="number"
            min={1}
            max={5}
            value={config.numberOfImages}
            onChange={(e) => onConfigChange({ numberOfImages: parseInt(e.target.value, 10) })}
            className="w-full bg-gray-700 border-gray-600 rounded-md px-3 py-2 text-white focus:ring-yellow-500 focus:border-yellow-500"
          />
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !config.apiKey || !config.prompt}
        className="w-full text-lg font-semibold text-white bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 rounded-lg py-3 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          'Generate'
        )}
      </button>
    </div>
  );
};
