import React from 'react';
import { ProductImage } from '../types';
import SpinnerIcon from './icons/SpinnerIcon';

interface ImageCardProps {
  image: ProductImage;
}

const ImageCard: React.FC<ImageCardProps> = ({ image }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative">
          <img src={image.originalUrl} alt="Original product" className="aspect-square object-cover w-full h-full" />
          <div className="absolute top-0 right-0 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-bl-lg">Original</div>
        </div>
        <div className="relative flex items-center justify-center bg-gray-900 aspect-square">
          {image.status === 'processing' && (
            <div className="text-center text-gray-400">
              <SpinnerIcon className="h-10 w-10 text-teal-400 animate-spin mx-auto" />
              <p className="mt-2 text-sm">Generating...</p>
            </div>
          )}
          {image.status === 'error' && (
             <div className="p-4 text-center text-red-400">
                <p className="font-semibold">Error</p>
                <p className="text-xs">{image.error || 'An unknown error occurred.'}</p>
             </div>
          )}
          {image.status === 'done' && image.generatedUrl && (
            <>
              <img src={image.generatedUrl} alt="Generated studio" className="aspect-square object-cover w-full h-full" />
              <div className="absolute top-0 right-0 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded-bl-lg">AI Generated</div>
            </>
          )}
           {image.status === 'pending' && (
            <div className="text-center text-gray-500">
              <p>Waiting to generate...</p>
            </div>
          )}
        </div>
      </div>
      {image.status === 'done' && image.generatedUrl && (
        <a
          href={image.generatedUrl}
          download={`tarekul-ai-studio-${image.file.name}`}
          className="block w-full bg-teal-500 text-white text-center py-3 font-semibold transition-colors duration-300 hover:bg-teal-600"
        >
          Download
        </a>
      )}
    </div>
  );
};

export default ImageCard;
