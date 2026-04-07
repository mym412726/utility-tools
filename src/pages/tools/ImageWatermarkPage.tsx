import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Droplet, RefreshCw } from 'lucide-react';

const ImageWatermarkPage: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [watermarkText, setWatermarkText] = useState<string>('版权所有');
  const [color, setColor] = useState<string>('#ffffff');
  const [opacity, setOpacity] = useState<number>(0.5);
  const [fontSize, setFontSize] = useState<number>(40);
  const [position, setPosition] = useState<string>('bottom-right');
  const [resultImage, setResultImage] = useState<string | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const applyWatermark = () => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw original image
      ctx.drawImage(img, 0, 0);
      
      // Setup watermark style
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      
      // Measure text
      const metrics = ctx.measureText(watermarkText);
      const textWidth = metrics.width;
      const textHeight = fontSize;
      
      let x = 0;
      let y = 0;
      const padding = 20;

      // Calculate position
      switch (position) {
        case 'top-left':
          x = padding;
          y = textHeight + padding;
          break;
        case 'top-right':
          x = canvas.width - textWidth - padding;
          y = textHeight + padding;
          break;
        case 'bottom-left':
          x = padding;
          y = canvas.height - padding;
          break;
        case 'bottom-right':
          x = canvas.width - textWidth - padding;
          y = canvas.height - padding;
          break;
        case 'center':
          x = (canvas.width - textWidth) / 2;
          y = (canvas.height + textHeight) / 2;
          break;
        case 'tile':
          // Special case for tiled watermark
          const stepX = textWidth + 50;
          const stepY = textHeight + 50;
          
          ctx.translate(canvas.width/2, canvas.height/2);
          ctx.rotate(-Math.PI / 6);
          ctx.translate(-canvas.width/2, -canvas.height/2);
          
          // Create a bounding box larger than the canvas to ensure full coverage after rotation
          const diagonal = Math.sqrt(Math.pow(canvas.width, 2) + Math.pow(canvas.height, 2));
          const offsetX = (diagonal - canvas.width) / 2;
          const offsetY = (diagonal - canvas.height) / 2;

          for (let ty = -offsetY; ty < canvas.height + offsetY; ty += stepY) {
            for (let tx = -offsetX; tx < canvas.width + offsetX; tx += stepX) {
              ctx.fillText(watermarkText, tx, ty);
            }
          }
          
          setResultImage(canvas.toDataURL('image/png'));
          return; // Exit early for tile
      }

      if (position !== 'tile') {
        ctx.fillText(watermarkText, x, y);
      }
      
      setResultImage(canvas.toDataURL('image/png'));
    };
    img.src = image;
  };

  useEffect(() => {
    if (image) {
      applyWatermark();
    }
  }, [image, watermarkText, color, opacity, fontSize, position]);

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.download = `watermark-${Date.now()}.png`;
      link.href = resultImage;
      link.click();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Droplet className="w-8 h-8 text-blue-600" />
          图片加水印
        </h1>
        <p className="text-gray-600">
          为图片添加自定义文字水印，支持调整颜色、透明度、大小和位置。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
            <Upload className="w-12 h-12 text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">点击或拖拽上传需要加水印的图片</p>
            <label className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
              选择图片
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-800">水印设置</h3>
                <button
                  onClick={() => setImage(null)}
                  className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="重新上传"
                >
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">水印文字</label>
                  <input
                    type="text"
                    value={watermarkText}
                    onChange={(e) => setWatermarkText(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">文字颜色</label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="h-10 w-14 cursor-pointer rounded border border-gray-300"
                    />
                    <span className="text-sm font-mono text-gray-500">{color}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    透明度: {Math.round(opacity * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.05"
                    value={opacity}
                    onChange={(e) => setOpacity(parseFloat(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    字体大小: {fontSize}px
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="200"
                    step="1"
                    value={fontSize}
                    onChange={(e) => setFontSize(parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">水印位置</label>
                  <select
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="bottom-right">右下角</option>
                    <option value="bottom-left">左下角</option>
                    <option value="top-right">右上角</option>
                    <option value="top-left">左上角</option>
                    <option value="center">居中</option>
                    <option value="tile">平铺铺满 (倾斜)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleDownload}
                className="w-full py-3 flex items-center justify-center gap-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                <Download className="w-5 h-5" />
                下载结果图片
              </button>
            </div>

            <div className="lg:col-span-2">
              <div className="h-full min-h-[400px] border border-gray-200 rounded-xl bg-gray-50 flex items-center justify-center p-4 overflow-hidden relative">
                {resultImage && (
                  <img 
                    src={resultImage} 
                    alt="Watermark preview" 
                    className="max-w-full max-h-[600px] object-contain shadow-sm"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden"></canvas>
    </div>
  );
};

export default ImageWatermarkPage;
