import React, { useState, useRef } from 'react';
import { Upload, Download, Crop, RefreshCw, Check } from 'lucide-react';
import Cropper, { ReactCropperElement } from 'react-cropper';
import 'cropperjs/dist/cropper.css';

const ImageCropperPage: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const cropperRef = useRef<ReactCropperElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setCroppedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCrop = () => {
    if (cropperRef.current && cropperRef.current.cropper) {
      const croppedCanvas = cropperRef.current.cropper.getCroppedCanvas({
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high',
      });
      if (croppedCanvas) {
        setCroppedImage(croppedCanvas.toDataURL('image/png'));
      }
    }
  };

  const handleDownload = () => {
    if (croppedImage) {
      const link = document.createElement('a');
      link.download = `cropped-image-${Date.now()}.png`;
      link.href = croppedImage;
      link.click();
    }
  };

  const reset = () => {
    setImage(null);
    setCroppedImage(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Crop className="w-8 h-8 text-blue-600" />
          图片裁剪
        </h1>
        <p className="text-gray-600">
          自由裁剪图片区域，支持自定义比例，生成高质量裁剪结果。纯本地处理，保护隐私。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        {!image ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
            <Upload className="w-12 h-12 text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">点击或拖拽上传需要裁剪的图片</p>
            <label className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
              选择图片
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">调整裁剪区域</h3>
              <div className="flex gap-3">
                <button
                  onClick={reset}
                  className="px-4 py-2 flex items-center gap-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  重新上传
                </button>
                <button
                  onClick={handleCrop}
                  className="px-4 py-2 flex items-center gap-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Check className="w-4 h-4" />
                  确认裁剪
                </button>
              </div>
            </div>

            <div className="border rounded-lg overflow-hidden bg-gray-100">
              <Cropper
                src={image}
                style={{ height: 400, width: '100%' }}
                initialAspectRatio={1}
                guides={true}
                ref={cropperRef}
                viewMode={1}
                background={false}
                responsive={true}
                autoCropArea={0.8}
                checkOrientation={false}
              />
            </div>

            {croppedImage && (
              <div className="mt-8 pt-8 border-t">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-gray-800">裁剪结果预览</h3>
                  <button
                    onClick={handleDownload}
                    className="px-4 py-2 flex items-center gap-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    下载图片
                  </button>
                </div>
                <div className="border rounded-lg p-4 bg-gray-50 flex justify-center">
                  <img src={croppedImage} alt="Cropped result" className="max-w-full max-h-80 object-contain shadow-sm" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageCropperPage;
