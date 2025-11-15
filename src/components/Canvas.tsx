import { useEffect, useRef } from 'react';
import { useWhiteboardStore, whiteboardActions } from '../store/whiteboardStore';
import type { Point } from '../types/whiteboard';
import { createDrawingElement, renderElement } from '../utils/drawingUtils';

const Canvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const {
    elements,
    currentElement,
    selectedTool,
    strokeStyle,
    isDrawing
  } = useWhiteboardStore();

  // Initialize canvas and set up responsive resizing
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      
      const canvas = canvasRef.current;
      // Match parent container size
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      
      // Redraw all elements when canvas is resized
      redrawCanvas();
    };

    window.addEventListener('resize', handleResize);
    // Initial sizing
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Redraw canvas when elements change
  useEffect(() => {
    redrawCanvas();
  }, [elements, currentElement]);

  // Function to redraw all elements and the current element being drawn
  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all completed elements
    elements.forEach(element => {
      renderElement(ctx, element);
    });

    // Draw the element currently being drawn
    if (currentElement) {
      renderElement(ctx, currentElement);
    }
  };

  // Get mouse/touch position relative to canvas
  const getCoordinates = (event: React.MouseEvent | React.TouchEvent): Point => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    
    let clientX, clientY;
    
    // Handle both mouse and touch events
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
      clientY = event.touches[0].clientY;
    } else {
      clientX = event.clientX;
      clientY = event.clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  // Handle mouse/touch down event (start drawing)
  const handlePointerDown = (event: React.MouseEvent | React.TouchEvent) => {
    const startPoint = getCoordinates(event);
    const newElement = createDrawingElement(selectedTool, startPoint, strokeStyle);
    whiteboardActions.startDrawing(newElement);
  };

  // Handle mouse/touch move event (continue drawing)
  const handlePointerMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !currentElement) return;

    const newPoint = getCoordinates(event);
    
    // Update the current element based on the tool type
    const updatedElement = { 
      ...currentElement,
      points: [...currentElement.points, newPoint]
    };
    
    whiteboardActions.updateCurrentElement(updatedElement);
  };

  // Handle mouse/touch up event (finish drawing)
  const handlePointerUp = () => {
    if (isDrawing) {
      whiteboardActions.finishDrawing();
    }
  };

  // Handle pointer leaving the canvas
  const handlePointerLeave = () => {
    if (isDrawing) {
      whiteboardActions.finishDrawing();
    }
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full bg-white border border-gray-300 rounded shadow-sm cursor-crosshair touch-none"
      onMouseDown={handlePointerDown}
      onMouseMove={handlePointerMove}
      onMouseUp={handlePointerUp}
      onMouseLeave={handlePointerLeave}
      onTouchStart={handlePointerDown}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerUp}
    />
  );
};

export default Canvas;