import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, RotateCcw, RotateCw, RefreshCw } from 'lucide-react';

const ImageRotatorPage: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [rotation, setRotation] = useState<number>(0);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setRotation(0);
      };
      reader.readAsDataURL(file);
    }
  };

  const applyRotation = () => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      // Normalize rotation to 0-360
      const currentRotation = ((rotation % 360) + 360) % 360;
      
      // Calculate new canvas dimensions
      if (currentRotation === 90 || currentRotation === 270) {
        canvas.width = img.height;
        canvas.height = img.width;
      } else {
        canvas.width = img.width;
        canvas.height = img.height;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((currentRotation * Math.PI) / 180);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      
      setResultImage(canvas.toDataURL('image/png'));
    };
    img.src = image;
  };

  useEffect(() => {
    if (image) {
      applyRotation();
    }
  }, [image, rotation]);

  const handleRotate = (deg: number) => {
    setRotation(prev => prev + deg);
  };

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.download = `rotated-${rotation}deg-${Date.now()}.png`;
      link.href = resultImage;
      link.click();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <RotateCw className="w-8 h-8 text-blue-600" />
          图片旋转
        </h1>
        <p className="text-gray-600">
          支持顺时针、逆时针 90 度旋转以及自定义角度旋转图片。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
            <Upload className="w-12 h-12 text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">点击或拖拽上传需要旋转的图片</p>
            <label className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
              选择图片
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">控制面板</h3>
              <button
                onClick={() => setImage(null)}
                className="px-4 py-2 flex items-center gap-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                重新上传
              </button>
            </div>

            <div className="flex flex-wrap gap-4 items-center bg-gray-50 p-4 rounded-lg border justify-center">
              <button
                onClick={() => handleRotate(-90)}
                className="px-4 py-2 flex items-center gap-2 text-gray-700 bg-white border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                逆时针 90°
              </button>
              <button
                onClick={() => handleRotate(90)}
                className="px-4 py-2 flex items-center gap-2 text-gray-700 bg-white border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <RotateCw className="w-5 h-5" />
                顺时针 90°
              </button>
              <div className="w-px h-8 bg-gray-300 mx-2"></div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-600">当前角度:</span>
                <span className="font-mono bg-white px-3 py-1 border rounded text-blue-600 font-bold w-16 text-center">
                  {((rotation % 360) + 360) % 360}°
                </span>
              </div>
            </div>

            {resultImage && (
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
                <div className="border rounded-lg p-4 bg-gray-50 flex justify-center min-h-[300px]">
                  <img src={resultImage} alt="Rotated result" className="max-w-full max-h-[500px] object-contain shadow-sm" />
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

export default ImageRotatorPage;
