import { create } from "zustand";
import type {
  DrawingElement,
  DrawingTool,
  ImageData,
  StrokeStyle,
  WhiteboardState,
} from "../types/whiteboard";
import { generateId } from "../utils/drawingUtils";

const defaultStrokeStyle: StrokeStyle = {
  color: "#000000",
  width: 5,
};

export const useWhiteboardStore = create<WhiteboardState>(() => ({
  elements: [],
  history: [[]],
  historyIndex: 0,
  currentElement: null,
  selectedTool: "pen",
  strokeStyle: defaultStrokeStyle,
  isDrawing: false,
  images: [],
}));

// Actions to update the whiteboard state
export const whiteboardActions = {
  // Tool selection
  setSelectedTool: (tool: DrawingTool) =>
    useWhiteboardStore.setState({ selectedTool: tool }),

  // Stroke style
  setStrokeColor: (color: string) =>
    useWhiteboardStore.setState((state) => ({
      strokeStyle: { ...state.strokeStyle, color },
    })),

  setStrokeWidth: (width: number) =>
    useWhiteboardStore.setState((state) => ({
      strokeStyle: { ...state.strokeStyle, width },
    })),

  // Image handling
  addImage: (image: ImageData) =>
    useWhiteboardStore.setState((state) => ({
      images: [...state.images, image],
    })),

  addImageToCanvas: (image: ImageData, position: { x: number; y: number }) => {
    const imageElement: DrawingElement = {
      id: generateId(),
      type: "image",
      points: [position],
      strokeStyle: useWhiteboardStore.getState().strokeStyle,
      imageData: image,
      width: 300,
      height: 200,
    };

    useWhiteboardStore.setState((state) => {
      const newElements = [...state.elements, imageElement];
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        newElements,
      ];

      return {
        elements: newElements,
        history: newHistory,
        historyIndex: state.historyIndex + 1,
      };
    });
  },

  // Drawing elements
  startDrawing: (element: DrawingElement) =>
    useWhiteboardStore.setState({
      currentElement: element,
      isDrawing: true,
    }),

  updateCurrentElement: (element: DrawingElement) =>
    useWhiteboardStore.setState({
      currentElement: element,
    }),

  finishDrawing: () =>
    useWhiteboardStore.setState((state) => {
      if (!state.currentElement) return state;

      // Save current elements to history, truncating any future history
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        [...state.elements, state.currentElement],
      ];

      return {
        elements: [...state.elements, state.currentElement],
        currentElement: null,
        isDrawing: false,
        history: newHistory,
        historyIndex: state.historyIndex + 1,
      };
    }),

  // Undo/Redo
  undo: () =>
    useWhiteboardStore.setState((state) => {
      if (state.historyIndex <= 0) return state;

      const newIndex = state.historyIndex - 1;
      return {
        elements: [...state.history[newIndex]],
        historyIndex: newIndex,
      };
    }),

  redo: () =>
    useWhiteboardStore.setState((state) => {
      if (state.historyIndex >= state.history.length - 1) return state;

      const newIndex = state.historyIndex + 1;
      return {
        elements: [...state.history[newIndex]],
        historyIndex: newIndex,
      };
    }),

  // Clear canvas
  clearCanvas: () =>
    useWhiteboardStore.setState((state) => {
      const newHistory = [
        ...state.history.slice(0, state.historyIndex + 1),
        [],
      ];

      return {
        elements: [],
        currentElement: null,
        isDrawing: false,
        history: newHistory,
        historyIndex: state.historyIndex + 1,
      };
    }),
};
