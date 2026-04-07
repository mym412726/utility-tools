import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Maximize, RefreshCw, Lock, Unlock } from 'lucide-react';

const ImageResizerPage: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState({ width: 0, height: 0 });
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [keepRatio, setKeepRatio] = useState(true);
  const [resizedImage, setResizedImage] = useState<string | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          setOriginalSize({ width: img.width, height: img.height });
          setWidth(img.width);
          setHeight(img.height);
          setImage(img.src);
          setResizedImage(null);
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newWidth = parseInt(e.target.value) || 0;
    setWidth(newWidth);
    if (keepRatio && originalSize.width > 0) {
      setHeight(Math.round((newWidth * originalSize.height) / originalSize.width));
    }
  };

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHeight = parseInt(e.target.value) || 0;
    setHeight(newHeight);
    if (keepRatio && originalSize.height > 0) {
      setWidth(Math.round((newHeight * originalSize.width) / originalSize.height));
    }
  };

  const applyResize = () => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      setResizedImage(canvas.toDataURL('image/png'));
    };
    img.src = image;
  };

  useEffect(() => {
    if (image) {
      applyResize();
    }
  }, [width, height, image]);

  const handleDownload = () => {
    if (resizedImage) {
      const link = document.createElement('a');
      link.download = `resized-${width}x${height}.png`;
      link.href = resizedImage;
      link.click();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Maximize className="w-8 h-8 text-blue-600" />
          图片尺寸调整
        </h1>
        <p className="text-gray-600">
          自定义调整图片的宽度和高度，支持保持原图比例。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
            <Upload className="w-12 h-12 text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">点击或拖拽上传需要调整尺寸的图片</p>
            <label className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
              选择图片
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">尺寸设置</h3>
              <button
                onClick={() => setImage(null)}
                className="px-4 py-2 flex items-center gap-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                重新上传
              </button>
            </div>

            <div className="flex flex-wrap gap-4 items-end bg-gray-50 p-4 rounded-lg border">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">宽度 (px)</label>
                <input
                  type="number"
                  value={width || ''}
                  onChange={handleWidthChange}
                  className="w-24 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              
              <button
                onClick={() => setKeepRatio(!keepRatio)}
                className={`p-2 rounded-lg border transition-colors ${keepRatio ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-gray-200 text-gray-400'}`}
                title={keepRatio ? "解除比例锁定" : "保持原比例"}
              >
                {keepRatio ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
              </button>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">高度 (px)</label>
                <input
                  type="number"
                  value={height || ''}
                  onChange={handleHeightChange}
                  className="w-24 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="ml-auto text-sm text-gray-500 pb-2">
                原尺寸: {originalSize.width} × {originalSize.height} px
              </div>
            </div>

            {resizedImage && (
              <div className="mt-8 pt-8 border-t">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-800">预览</h3>
                  <button
                    onClick={handleDownload}
                    className="px-4 py-2 flex items-center gap-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    下载图片
                  </button>
                </div>
                <div className="border rounded-lg p-4 bg-gray-50 flex justify-center overflow-auto max-h-[500px]">
                  <img src={resizedImage} alt="Resized" className="shadow-sm" style={{ width: width, height: height, maxWidth: 'none' }} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden"></canvas>
    </div>
  );
};

export default ImageResizerPage;
