import type {
  DrawingElement,
  DrawingTool,
  ImageData,
  Point,
  StrokeStyle,
} from "../types/whiteboard";

// Generate a unique ID for elements
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};

// Create a new drawing element
export const createDrawingElement = (
  type: DrawingTool,
  startPoint: Point,
  strokeStyle: StrokeStyle
): DrawingElement => {
  return {
    id: generateId(),
    type,
    points: [startPoint],
    strokeStyle: { ...strokeStyle },
  };
};

// Calculate distance between two points
export const distance = (p1: Point, p2: Point): number => {
  return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
};

// Draw a line between two points
export const drawLine = (
  ctx: CanvasRenderingContext2D,
  start: Point,
  end: Point,
  strokeStyle: StrokeStyle
): void => {
  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  ctx.lineTo(end.x, end.y);
  ctx.strokeStyle = strokeStyle.color;
  ctx.lineWidth = strokeStyle.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
};

// Draw a rectangle
export const drawRectangle = (
  ctx: CanvasRenderingContext2D,
  start: Point,
  end: Point,
  strokeStyle: StrokeStyle
): void => {
  const width = end.x - start.x;
  const height = end.y - start.y;

  ctx.beginPath();
  ctx.rect(start.x, start.y, width, height);
  ctx.strokeStyle = strokeStyle.color;
  ctx.lineWidth = strokeStyle.width;
  ctx.stroke();
};

// Draw a circle
export const drawCircle = (
  ctx: CanvasRenderingContext2D,
  start: Point,
  end: Point,
  strokeStyle: StrokeStyle
): void => {
  const radius = Math.sqrt(
    Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2)
  );

  ctx.beginPath();
  ctx.arc(start.x, start.y, radius, 0, 2 * Math.PI);
  ctx.strokeStyle = strokeStyle.color;
  ctx.lineWidth = strokeStyle.width;
  ctx.stroke();
};

// Draw a zigzag line
export const drawZigzag = (
  ctx: CanvasRenderingContext2D,
  start: Point,
  end: Point,
  strokeStyle: StrokeStyle
): void => {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;
  const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
  
  // Number of zigzag segments (adjust for density)
  const segments = Math.max(4, Math.floor(distance / 20));
  
  // Zigzag amplitude (height of the peaks)
  const amplitude = Math.min(20, distance / 8);
  
  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  
  for (let i = 1; i <= segments; i++) {
    const t = i / segments;
    
    // Calculate base position along the line
    const baseX = start.x + deltaX * t;
    const baseY = start.y + deltaY * t;
    
    // Calculate perpendicular offset for zigzag
    const perpX = -deltaY / distance; // Perpendicular vector X
    const perpY = deltaX / distance;  // Perpendicular vector Y
    
    // Alternate between positive and negative amplitude
    const zigzagOffset = amplitude * (i % 2 === 0 ? 1 : -1);
    
    const zigzagX = baseX + perpX * zigzagOffset;
    const zigzagY = baseY + perpY * zigzagOffset;
    
    ctx.lineTo(zigzagX, zigzagY);
  }
  
  // End at the exact end point
  ctx.lineTo(end.x, end.y);
  
  ctx.strokeStyle = strokeStyle.color;
  ctx.lineWidth = strokeStyle.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
};

// Draw an image element
export const drawImage = (
  ctx: CanvasRenderingContext2D,
  point: Point,
  width: number,
  height: number,
  strokeStyle: StrokeStyle,
  imageData?: ImageData
): void => {
  const x = point.x;
  const y = point.y;

  if (imageData) {
    // Create an image element
    const img = new Image();
    img.src = imageData.src;

    // Draw a border while image loads
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.strokeStyle = strokeStyle.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw placeholder background
    ctx.fillStyle = "#f0f0f0";
    ctx.fillRect(x, y, width, height);

    // Draw image name at the center while loading
    ctx.font = "14px Arial";
    ctx.fillStyle = "#555555";
    ctx.textAlign = "center";
    ctx.fillText(
      imageData.name.length > 20
        ? imageData.name.substring(0, 20) + "..."
        : imageData.name,
      x + width / 2,
      y + height / 2
    );

    // Draw the image when it loads
    img.onload = () => {
      // Calculate aspect ratio to maintain proportions
      const imgAspect = img.width / img.height;
      const containerAspect = width / height;

      let drawWidth = width;
      let drawHeight = height;
      let offsetX = 0;
      let offsetY = 0;

      // Adjust dimensions to maintain aspect ratio
      if (imgAspect > containerAspect) {
        // Image is wider than container
        drawHeight = width / imgAspect;
        offsetY = (height - drawHeight) / 2;
      } else {
        // Image is taller than container
        drawWidth = height * imgAspect;
        offsetX = (width - drawWidth) / 2;
      }

      // Draw image with proper dimensions
      ctx.drawImage(img, x + offsetX, y + offsetY, drawWidth, drawHeight);

      // Draw border
      ctx.beginPath();
      ctx.rect(x, y, width, height);
      ctx.strokeStyle = strokeStyle.color;
      ctx.lineWidth = 2;
      ctx.stroke();
    };
  } else {
    // If no image data, just draw an empty box
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.fillStyle = "#f0f0f0";
    ctx.fill();
    ctx.strokeStyle = strokeStyle.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw placeholder text
    ctx.font = "14px Arial";
    ctx.fillStyle = "#555555";
    ctx.textAlign = "center";
    ctx.fillText("Image placeholder", x + width / 2, y + height / 2);
  }
};

// Draw a free-form path
export const drawPath = (
  ctx: CanvasRenderingContext2D,
  points: Point[],
  strokeStyle: StrokeStyle
): void => {
  if (points.length < 2) return;

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }

  ctx.strokeStyle = strokeStyle.color;
  ctx.lineWidth = strokeStyle.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
};

// Render a single drawing element to the canvas
export const renderElement = (
  ctx: CanvasRenderingContext2D,
  element: DrawingElement
): void => {
  const { type, points, strokeStyle } = element;

  switch (type) {
    case "pen":
      drawPath(ctx, points, strokeStyle);
      break;
    case "eraser": {
      // For eraser, we use the same drawing but with white/background color
      const eraserStyle = { ...strokeStyle, color: "#ffffff" };
      drawPath(ctx, points, eraserStyle);
      break;
    }
    case "line":
      if (points.length >= 2) {
        drawLine(ctx, points[0], points[points.length - 1], strokeStyle);
      }
      break;
    case "zigzag":
      if (points.length >= 2) {
        drawZigzag(ctx, points[0], points[points.length - 1], strokeStyle);
      }
      break;
    case "rectangle":
      if (points.length >= 2) {
        drawRectangle(ctx, points[0], points[points.length - 1], strokeStyle);
      }
      break;
    case "circle":
      if (points.length >= 2) {
        drawCircle(ctx, points[0], points[points.length - 1], strokeStyle);
      }
      break;
    case "image":
      if (points.length > 0 && element.width && element.height) {
        drawImage(
          ctx,
          points[0],
          element.width,
          element.height,
          strokeStyle,
          element.imageData
        );
      }
      break;
    default:
      break;
  }
};

// Export canvas as PNG
export const exportToPNG = (canvas: HTMLCanvasElement): void => {
  // Create temporary link element
  const link = document.createElement("a");
  // Set download attributes
  link.download = `whiteboard-${new Date().toISOString().slice(0, 10)}.png`;
  link.href = canvas.toDataURL("image/png");
  // Simulate click to trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
