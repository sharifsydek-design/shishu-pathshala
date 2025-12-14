
import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Eraser, Trash2, Download, Palette } from 'lucide-react';
import { playSound } from '../services/audioService';

const DrawingPad: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null); // Cache the rect

  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(10);

  // Optimized resize handler
  useEffect(() => {
    const updateCanvasSize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        rectRef.current = rect; // Cache rect
        
        // Only resize if dimensions actually changed to avoid clearing canvas unnecessarily
        if (canvas.width !== rect.width || canvas.height !== rect.height) {
            // Save current content
            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = canvas.width;
            tempCanvas.height = canvas.height;
            const tempCtx = tempCanvas.getContext('2d');
            if(tempCtx) tempCtx.drawImage(canvas, 0, 0);

            canvas.width = rect.width;
            canvas.height = rect.height;
            
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0,0, canvas.width, canvas.height);
                // Restore content
                ctx.drawImage(tempCanvas, 0, 0);
                ctx.strokeStyle = color; // Restore color
            }
        }
      }
    };

    updateCanvasSize();
    
    // Debounce resize slightly
    let timeoutId: number;
    const handleResize = () => {
        clearTimeout(timeoutId);
        timeoutId = window.setTimeout(updateCanvasSize, 100);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', updateCanvasSize); // Update rect on scroll

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', updateCanvasSize);
    };
  }, []);

  // Use cached rect for performance
  const getCoordinates = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    // If rect is missing, fetch it
    if (!rectRef.current) {
        rectRef.current = canvas.getBoundingClientRect();
    }
    const rect = rectRef.current;

    let clientX, clientY;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
      offsetX: (clientX - rect.left) * scaleX,
      offsetY: (clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Refresh rect on start just in case
    rectRef.current = canvas.getBoundingClientRect();

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    setIsDrawing(true);
    const { offsetX, offsetY } = getCoordinates(e, canvas);
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Use requestAnimationFrame for smoother visual updates if needed, 
    // but direct drawing is usually fine for simple lines. 
    // The optimization here is using the cached rect in getCoordinates.
    const { offsetX, offsetY } = getCoordinates(e, canvas);
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) ctx.beginPath();
  };

  const clearCanvas = () => {
    playSound('pop');
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const downloadDrawing = () => {
    playSound('success');
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'my-art.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const changeColor = (c: string) => {
      setColor(c);
      playSound('click');
  };

  const colors = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#8B4513'];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[800px] bg-white rounded-[3rem] shadow-[0_10px_0_#e5e7eb] overflow-hidden border-8 border-pink-300 transform-gpu">
      
      {/* Tools Header */}
      <div className="p-4 bg-pink-100 border-b-4 border-pink-200 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Colors */}
        <div className="flex flex-wrap gap-2 justify-center bg-white p-3 rounded-2xl shadow-sm border-2 border-pink-100">
          {colors.map(c => (
             <button
                key={c}
                onClick={() => changeColor(c)}
                className={`w-10 h-10 rounded-full border-4 transition-transform ${color === c ? 'border-gray-800 scale-125 z-10' : 'border-white hover:scale-110'}`}
                style={{ backgroundColor: c }}
             />
          ))}
        </div>

        <div className="flex items-center gap-6 bg-white p-3 rounded-2xl shadow-sm border-2 border-pink-100">
            {/* Brush Size */}
             <div className="flex items-center gap-3">
                 <div className="w-4 h-4 rounded-full bg-pink-300"></div>
                 <input 
                    type="range" 
                    min="5" 
                    max="40" 
                    value={brushSize} 
                    onChange={(e) => setBrushSize(parseInt(e.target.value))}
                    className="w-32 accent-pink-500 h-4 rounded-full cursor-pointer"
                 />
                 <div className="w-8 h-8 rounded-full bg-pink-500"></div>
             </div>
             {/* Current Color Indicator */}
             <div className="w-12 h-12 rounded-full border-4 border-gray-200 shadow-inner" style={{ backgroundColor: color }}></div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button onClick={() => { playSound('click'); setColor('#FFFFFF'); }} className="p-3 bg-white rounded-2xl shadow border-b-4 border-gray-200 hover:bg-gray-50 active:border-b-0 active:translate-y-1 transition-all text-gray-700" title="মুছে ফেলো">
            <Eraser className="w-8 h-8" />
          </button>
          <button onClick={clearCanvas} className="p-3 bg-red-100 rounded-2xl shadow border-b-4 border-red-200 hover:bg-red-200 active:border-b-0 active:translate-y-1 transition-all text-red-500" title="সব মুছো">
            <Trash2 className="w-8 h-8" />
          </button>
          <button onClick={downloadDrawing} className="p-3 bg-green-100 rounded-2xl shadow border-b-4 border-green-200 hover:bg-green-200 active:border-b-0 active:translate-y-1 transition-all text-green-600" title="সেভ করো">
            <Download className="w-8 h-8" />
          </button>
        </div>
      </div>
      
      {/* Canvas Area */}
      <div ref={containerRef} className="flex-1 relative touch-none cursor-crosshair bg-white">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-full block"
        />
        {/* Helper Text */}
        {!isDrawing && (
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-10 flex flex-col items-center">
                 <Palette size={100} />
                 <p className="text-3xl font-black mt-4">এখানে আঁকো</p>
             </div>
        )}
      </div>
    </div>
  );
};

export default DrawingPad;
