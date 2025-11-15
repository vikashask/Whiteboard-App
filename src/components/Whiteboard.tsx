import Canvas from './Canvas';
import Toolbar from './Toolbar';

const Whiteboard = () => {
  return (
    <div className="flex h-screen w-full bg-gray-50">
      <div className="w-64 p-4 border-r border-gray-200 overflow-y-auto">
        <h1 className="text-xl font-bold text-gray-800 mb-4">Whiteboard App</h1>
        <Toolbar />
      </div>
      <div className="flex-1 p-4">
        <div className="h-full w-full">
          <Canvas />
        </div>
      </div>
    </div>
  );
};

export default Whiteboard;