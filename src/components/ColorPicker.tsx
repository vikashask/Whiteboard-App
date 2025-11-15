import { useWhiteboardStore, whiteboardActions } from '../store/whiteboardStore';

// Pre-defined color options
const colorOptions = [
  '#000000', // Black
  '#ffffff', // White
  '#ff0000', // Red
  '#00ff00', // Green
  '#0000ff', // Blue
  '#ffff00', // Yellow
  '#ff00ff', // Magenta
  '#00ffff', // Cyan
  '#ff8800', // Orange
  '#8800ff', // Purple
];

const ColorPicker = () => {
  const { strokeStyle } = useWhiteboardStore();
  
  // Handle color change
  const handleColorChange = (color: string) => {
    whiteboardActions.setStrokeColor(color);
  };
  
  // Handle custom color input
  const handleCustomColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    whiteboardActions.setStrokeColor(e.target.value);
  };
  
  // Handle stroke width change
  const handleStrokeWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    whiteboardActions.setStrokeWidth(parseInt(e.target.value));
  };
  
  return (
    <div className="flex flex-col gap-4 p-2">
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-700 mb-1">
          Stroke Color
        </label>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((color) => (
            <button
              key={color}
              className={`w-6 h-6 rounded-full border ${
                strokeStyle.color === color ? 'border-2 border-gray-900' : 'border-gray-300'
              }`}
              style={{ backgroundColor: color }}
              onClick={() => handleColorChange(color)}
              aria-label={`Color ${color}`}
            />
          ))}
          <input
            type="color"
            value={strokeStyle.color}
            onChange={handleCustomColorChange}
            className="w-6 h-6 cursor-pointer"
            aria-label="Custom color picker"
          />
        </div>
      </div>
      
      <div className="flex flex-col">
        <label htmlFor="stroke-width" className="text-sm font-medium text-gray-700 mb-1">
          Stroke Width: {strokeStyle.width}px
        </label>
        <input
          id="stroke-width"
          type="range"
          min="1"
          max="20"
          value={strokeStyle.width}
          onChange={handleStrokeWidthChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};

export default ColorPicker;