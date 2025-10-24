import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ImageCard from './components/ImageCard';
import { ProductImage } from './types';
import { generateStudioImage } from './services/geminiService';
import SpinnerIcon from './components/icons/SpinnerIcon';

const App: React.FC = () => {
  const [images, setImages] = useState<ProductImage[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const handleFilesSelected = (files: File[]) => {
    setGlobalError(null);
    const newImages: ProductImage[] = files.map(file => ({
      id: `${file.name}-${Date.now()}`,
      file,
      originalUrl: URL.createObjectURL(file),
      status: 'pending',
    }));
    setImages(prev => [...prev, ...newImages]);
  };

  const handleGenerate = useCallback(async () => {
    const imagesToProcess = images.filter(img => img.status === 'pending');
    if (imagesToProcess.length === 0) {
      return;
    }

    setIsProcessing(true);
    setGlobalError(null);

    setImages(prev =>
      prev.map(img => (img.status === 'pending' ? { ...img, status: 'processing' } : img))
    );

    const processingPromises = imagesToProcess.map(async (image) => {
      try {
        const generatedUrl = await generateStudioImage(image.file);
        return { id: image.id, generatedUrl, status: 'done' as const };
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return { id: image.id, error: errorMessage, status: 'error' as const };
      }
    });

    const results = await Promise.all(processingPromises);
    
    setImages(prevImages => {
      return prevImages.map(img => {
        const result = results.find(r => r.id === img.id);
        if (result) {
          return { ...img, ...result };
        }
        return img;
      });
    });

    setIsProcessing(false);
  }, [images]);

  const hasPendingImages = images.some(img => img.status === 'pending');
  const hasImages = images.length > 0;

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-6 md:p-8">
      <div className="container mx-auto max-w-7xl">
        <Header />

        <main className="mt-8">
          <ImageUploader onFilesSelected={handleFilesSelected} isLoading={isProcessing} />

          {globalError && (
            <div className="my-4 p-4 bg-red-900 border border-red-700 text-red-200 rounded-lg text-center">
              {globalError}
            </div>
          )}

          {hasImages && (
            <div className="mt-8 text-center">
              <button
                onClick={handleGenerate}
                disabled={!hasPendingImages || isProcessing}
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-bold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:scale-100"
              >
                {isProcessing ? (
                  <>
                    <SpinnerIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                    Processing...
                  </>
                ) : `Generate ${images.filter(img => img.status === 'pending').length} Images`}
              </button>
            </div>
          )}
          
          {hasImages && (
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {images.map(image => (
                <ImageCard key={image.id} image={image} />
              ))}
            </div>
          )}

          {!hasImages && (
              <div className="text-center mt-12 text-gray-500">
                  <h3 className="text-2xl font-semibold">Welcome to the Studio!</h3>
                  <p className="mt-2">Upload your product images to get started.</p>
              </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default App;
