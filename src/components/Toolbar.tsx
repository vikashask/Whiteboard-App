import { useState } from 'react';
import { useWhiteboardStore, whiteboardActions } from '../store/whiteboardStore';
import type { DrawingTool } from '../types/whiteboard';
import { exportToPNG } from '../utils/drawingUtils';
import ColorPicker from './ColorPicker';
import ImageUploader from './ImageUploader';

// Helper function to get icon path based on tool type
const getToolIcon = (tool: DrawingTool) => {
  switch (tool) {
    case 'pen':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
          <path d="M2 2l7.586 7.586"></path>
          <circle cx="11" cy="11" r="2"></circle>
        </svg>
      );
    case 'eraser':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 20H7L3 16c-1.5-1.5-1.5-3.5 0-5l9-9c1.5-1.5 3.5-1.5 5 0l7 7c1.5 1.5 1.5 3.5 0 5l-4 4"></path>
          <path d="M11 11l9 9"></path>
        </svg>
      );
    case 'line':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="19" x2="19" y2="5"></line>
        </svg>
      );
    case 'rectangle':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        </svg>
      );
    case 'circle':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
        </svg>
      );
    case 'zigzag':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="2 12 6 8 10 16 14 8 18 16 22 12"></polyline>
        </svg>
      );
    case 'image':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      );
    default:
      return null;
  }
};

const Toolbar = () => {
  const { selectedTool } = useWhiteboardStore();
  const [showImageUploader, setShowImageUploader] = useState(false);
  
  // Available drawing tools
  const tools: DrawingTool[] = ['pen', 'eraser', 'line', 'zigzag', 'rectangle', 'circle'];
  
  // Handle tool selection
  const handleToolSelect = (tool: DrawingTool) => {
    whiteboardActions.setSelectedTool(tool);
  };
  
  // Handle undo
  const handleUndo = () => {
    whiteboardActions.undo();
  };
  
  // Handle redo
  const handleRedo = () => {
    whiteboardActions.redo();
  };
  
  // Handle clear canvas
  const handleClearCanvas = () => {
    if (window.confirm('Are you sure you want to clear the canvas?')) {
      whiteboardActions.clearCanvas();
    }
  };
  
  // Handle export as PNG
  const handleExport = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    
    exportToPNG(canvas);
  };

  // Handle opening image uploader
  const handleOpenImageUploader = () => {
    setShowImageUploader(true);
  };
  
  // Handle closing image uploader
  const handleCloseImageUploader = () => {
    setShowImageUploader(false);
  };
  
  return (
    <>
      <div className="flex flex-col bg-white shadow-md rounded-lg p-4 gap-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-gray-700">Tools</h3>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <button
                key={tool}
                className={`p-2 rounded ${
                  selectedTool === tool 
                    ? 'bg-blue-100 text-blue-600 border border-blue-300' 
                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200'
                }`}
                onClick={() => handleToolSelect(tool)}
                aria-label={`${tool} tool`}
                title={`${tool.charAt(0).toUpperCase() + tool.slice(1)} tool`}
              >
                {getToolIcon(tool)}
              </button>
            ))}
          </div>
        </div>
        
        <ColorPicker />
        
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-gray-700">Actions</h3>
          <div className="flex flex-wrap gap-2">
            <button
              className="flex items-center justify-center p-2 bg-gray-100 text-gray-700 rounded border border-gray-200 hover:bg-gray-200"
              onClick={handleUndo}
              aria-label="Undo"
              title="Undo"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 10h10a7 7 0 0 1 0 14h-1"></path>
                <path d="M9 6l-6 4 6 4"></path>
              </svg>
            </button>
            
            <button
              className="flex items-center justify-center p-2 bg-gray-100 text-gray-700 rounded border border-gray-200 hover:bg-gray-200"
              onClick={handleRedo}
              aria-label="Redo"
              title="Redo"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10H11a7 7 0 0 0 0 14h1"></path>
                <path d="M15 6l6 4-6 4"></path>
              </svg>
            </button>
            
            <button
              className="flex items-center justify-center p-2 bg-red-100 text-red-700 rounded border border-red-200 hover:bg-red-200"
              onClick={handleClearCanvas}
              aria-label="Clear Canvas"
              title="Clear Canvas"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18"></path>
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
              </svg>
            </button>
            
            <button
              className="flex items-center justify-center p-2 bg-green-100 text-green-700 rounded border border-green-200 hover:bg-green-200"
              onClick={handleExport}
              aria-label="Export as PNG"
              title="Export as PNG"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </button>
            
            <button
              className="flex items-center justify-center p-2 bg-purple-100 text-purple-700 rounded border border-purple-200 hover:bg-purple-200"
              onClick={handleOpenImageUploader}
              aria-label="Upload Image"
              title="Upload Image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {showImageUploader && <ImageUploader onClose={handleCloseImageUploader} />}
    </>
  );
};

export default Toolbar;