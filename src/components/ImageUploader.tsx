import { useRef, useState } from 'react';
import { whiteboardActions } from '../store/whiteboardStore';
import type { ImageData } from '../types/whiteboard';

type ImageUploaderProps = {
  onClose: () => void;
};

const ImageUploader = ({ onClose }: ImageUploaderProps) => {
  const [images, setImages] = useState<ImageData[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Process each file
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) {
        console.error('File is not an image:', file.name);
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imageUrl = event.target?.result as string;
          const newImage: ImageData = {
            id: Date.now().toString(),
            src: imageUrl,
            name: file.name,
            type: file.type,
            timestamp: new Date().toISOString()
          };
          
          setImages(prev => [...prev, newImage]);
          whiteboardActions.addImage(newImage);
        } catch (error) {
          console.error('Error processing image file:', error);
        }
      };
      
      reader.readAsDataURL(file);
    });

    // Reset the file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadAll = () => {
    // Place images on the canvas at different positions
    images.forEach((image, index) => {
      const position = {
        x: 100 + (index * 30),
        y: 100 + (index * 30),
      };
      whiteboardActions.addImageToCanvas(image, position);
    });
    
    onClose();
  };

  const handleRemoveImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Upload Images</h2>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Images
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="w-full p-2 border border-gray-300 rounded"
          />
          <p className="text-xs text-gray-500 mt-1">
            Accepted formats: JPG, PNG, GIF, SVG, etc.
          </p>
        </div>
        
        {images.length > 0 && (
          <div className="mb-6">
            <h3 className="text-md font-medium mb-2">Images to Upload ({images.length})</h3>
            <div className="max-h-60 overflow-y-auto border border-gray-200 rounded p-2">
              {images.map((image) => (
                <div key={image.id} className="mb-2 pb-2 border-b border-gray-200 last:border-0 flex items-center">
                  <div className="w-16 h-16 mr-3 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                    <img 
                      src={image.src} 
                      alt={image.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="font-medium truncate">{image.name}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(image.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <button 
                    onClick={() => handleRemoveImage(image.id)}
                    className="ml-2 text-red-500 hover:text-red-700"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 mr-2"
          >
            Cancel
          </button>
          <button
            onClick={handleUploadAll}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            disabled={images.length === 0}
          >
            Place on Canvas
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;