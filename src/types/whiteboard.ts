export type Point = {
  x: number;
  y: number;
};

export type DrawingTool =
  | "pen"
  | "eraser"
  | "line"
  | "rectangle"
  | "circle"
  | "zigzag"
  | "image";

export type StrokeStyle = {
  color: string;
  width: number;
};

export type ImageData = {
  id: string;
  src: string;
  name: string;
  type: string;
  timestamp: string;
  originalWidth?: number;
  originalHeight?: number;
};

export type DrawingElement = {
  id: string;
  type: DrawingTool;
  points: Point[];
  strokeStyle: StrokeStyle;
  imageData?: ImageData;
  width?: number;
  height?: number;
};

export type WhiteboardState = {
  elements: DrawingElement[];
  history: DrawingElement[][];
  historyIndex: number;
  currentElement: DrawingElement | null;
  selectedTool: DrawingTool;
  strokeStyle: StrokeStyle;
  isDrawing: boolean;
  images: ImageData[];
};
