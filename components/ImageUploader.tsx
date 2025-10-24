import React, { useRef } from 'react';
import UploadIcon from './icons/UploadIcon';

interface ImageUploaderProps {
  onFilesSelected: (files: File[]) => void;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onFilesSelected, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onFilesSelected(Array.from(event.target.files));
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onClick={handleClick}
        className={`bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer transition-all duration-300 hover:border-teal-400 hover:bg-gray-700 ${
          isLoading ? 'cursor-not-allowed opacity-50' : ''
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          multiple
          accept="image/png, image/jpeg, image/webp"
          disabled={isLoading}
        />
        <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
        <p className="mt-4 text-lg text-gray-300">
          <span className="font-semibold text-teal-400">Click to upload</span> or drag and drop
        </p>
        <p className="text-sm text-gray-500">PNG, JPG, WEBP accepted</p>
      </div>
    </div>
  );
};

export default ImageUploader;
