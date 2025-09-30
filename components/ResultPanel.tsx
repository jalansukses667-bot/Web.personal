
import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';

interface ResultPanelProps {
  images: string[];
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-yellow-500"></div>
    <p className="mt-4 text-lg text-gray-300">Generating images, please wait...</p>
  </div>
);

const Placeholder: React.FC = () => (
  <div className="flex items-center justify-center h-full text-center text-gray-500">
    <p className="text-lg">Your generated images will appear here.</p>
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex items-center justify-center h-full text-center text-red-400 bg-red-900/20 rounded-lg p-4">
    <div>
      <h3 className="font-bold text-lg mb-2">Generation Failed</h3>
      <p className="text-sm">{message}</p>
    </div>
  </div>
);

export const ResultPanel: React.FC<ResultPanelProps> = ({ images, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return <ErrorDisplay message={error} />;
    }
    if (images.length > 0) {
      return (
        <div className={`grid gap-4 ${images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {images.map((imgSrc, index) => (
            <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg">
              <img src={imgSrc} alt={`Generated result ${index + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                <a
                  href={imgSrc}
                  download={`gemini-generated-image-${index + 1}.jpeg`}
                  className="flex items-center gap-2 bg-white text-gray-800 font-bold py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-100 scale-90"
                >
                  <DownloadIcon className="w-5 h-5" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      );
    }
    return <Placeholder />;
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 p-6 rounded-lg shadow-lg min-h-[500px] lg:min-h-0 flex flex-col justify-center">
      {renderContent()}
    </div>
  );
};
