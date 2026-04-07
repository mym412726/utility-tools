import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FileImage, Download, Upload, RefreshCw } from 'lucide-react';

const ImageConverterPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [convertedUrl, setConvertedUrl] = useState<string>('');
  const [targetFormat, setTargetFormat] = useState<string>('image/png');
  const [isConverting, setIsConverting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const supportedFormats = [
    { value: 'image/jpeg', label: 'JPEG', extension: 'jpg' },
    { value: 'image/png', label: 'PNG', extension: 'png' },
    { value: 'image/webp', label: 'WebP', extension: 'webp' },
    { value: 'image/bmp', label: 'BMP', extension: 'bmp' },
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
        setConvertedUrl('');
      };
      reader.readAsDataURL(file);
    } else {
      alert('请选择有效的图片文件');
    }
  };

  const convertImage = async () => {
    if (!selectedFile) return;

    setIsConverting(true);
    try {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('无法创建canvas上下文');
        }
        
        ctx.drawImage(img, 0, 0);
        
        const quality = targetFormat === 'image/jpeg' ? 0.9 : undefined;
        const dataUrl = canvas.toDataURL(targetFormat, quality);
        setConvertedUrl(dataUrl);
      };
      img.src = previewUrl;
    } catch (error) {
      console.error('转换失败:', error);
      alert('图片转换失败，请重试');
    } finally {
      setIsConverting(false);
    }
  };

  const downloadConverted = () => {
    if (!convertedUrl) return;

    const format = supportedFormats.find(f => f.value === targetFormat);
    const extension = format?.extension || 'png';
    const originalName = selectedFile?.name.split('.')[0] || 'image';
    
    const link = document.createElement('a');
    link.download = `${originalName}_converted.${extension}`;
    link.href = convertedUrl;
    link.click();
  };

  const resetConverter = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setConvertedUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <FileImage className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">图片格式转换</h1>
          <p className="text-gray-600">在线转换图片格式，支持 JPEG、PNG、WebP、BMP</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">选择图片</h2>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              {!selectedFile ? (
                <div className="space-y-4">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                  <div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      选择图片文件
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">
                    支持 JPG、PNG、WebP、BMP 格式
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>文件名:</strong> {selectedFile.name}</p>
                    <p><strong>大小:</strong> {getFileSize(selectedFile.size)}</p>
                    <p><strong>类型:</strong> {selectedFile.type}</p>
                  </div>
                  <div className="flex space-x-2 justify-center">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      更换图片
                    </button>
                    <button
                      onClick={resetConverter}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      重置
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Target Format Selection */}
          {selectedFile && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">目标格式</h2>
              <div className="grid grid-cols-2 gap-3">
                {supportedFormats.map((format) => (
                  <label key={format.value} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="format"
                      value={format.value}
                      checked={targetFormat === format.value}
                      onChange={(e) => setTargetFormat(e.target.value)}
                      className="text-blue-500"
                    />
                    <span className="text-gray-700">{format.label}</span>
                  </label>
                ))}
              </div>
              
              <div className="mt-4">
                <button
                  onClick={convertImage}
                  disabled={isConverting || !selectedFile}
                  className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {isConverting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>转换中...</span>
                    </div>
                  ) : (
                    '开始转换'
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Preview Section */}
        <div className="space-y-6">
          {/* Original Preview */}
          {previewUrl && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">原始图片</h2>
              <div className="text-center">
                <img
                  src={previewUrl}
                  alt="原始图片"
                  className="max-w-full max-h-64 mx-auto rounded-lg border"
                />
              </div>
            </div>
          )}

          {/* Converted Preview */}
          {convertedUrl && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">转换结果</h2>
              <div className="text-center space-y-4">
                <img
                  src={convertedUrl}
                  alt="转换后的图片"
                  className="max-w-full max-h-64 mx-auto rounded-lg border"
                />
                <button
                  onClick={downloadConverted}
                  className="flex items-center space-x-2 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors mx-auto"
                >
                  <Download className="w-4 h-4" />
                  <span>下载转换后的图片</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">使用提示</h3>
        <div className="text-sm text-blue-700 space-y-2">
          <p>• 所有图片处理都在浏览器本地完成，保护您的隐私</p>
          <p>• WebP 格式通常能提供更好的压缩效果</p>
          <p>• PNG 格式支持透明背景，适合图标和图形</p>
          <p>• JPEG 格式适合照片，文件大小相对较小</p>
        </div>
      </div>

      {/* Back Button */}
      <div className="text-center">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>返回首页</span>
        </Link>
      </div>
    </div>
  );
};

export default ImageConverterPage;