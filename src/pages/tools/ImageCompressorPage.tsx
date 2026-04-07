import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Image as ImageIcon, Download, Upload, RefreshCw, Settings } from 'lucide-react';

const ImageCompressorPage = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  const [compressionLevel, setCompressionLevel] = useState<number>(80);
  const [maxWidth, setMaxWidth] = useState<number>(1920);
  const [maxHeight, setMaxHeight] = useState<number>(1080);
  const [isCompressing, setIsCompressing] = useState(false);
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setOriginalSize(file.size);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewUrl(e.target?.result as string);
        setCompressedUrl('');
        setCompressedSize(0);
      };
      reader.readAsDataURL(file);
    } else {
      alert('请选择有效的图片文件');
    }
  };

  const compressImage = async () => {
    if (!selectedFile || !previewUrl) return;

    setIsCompressing(true);
    try {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        
        // 计算缩放后的尺寸
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.floor(width * ratio);
          height = Math.floor(height * ratio);
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('无法创建canvas上下文');
        }
        
        // 使用更好的图像质量设置
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        ctx.drawImage(img, 0, 0, width, height);
        
        // 根据文件类型和质量设置进行压缩
        const quality = compressionLevel / 100;
        let dataUrl: string;
        
        if (selectedFile.type === 'image/jpeg') {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        } else if (selectedFile.type === 'image/webp') {
          dataUrl = canvas.toDataURL('image/webp', quality);
        } else {
          // PNG 使用无损压缩，但可以通过降低色深来减小文件大小
          dataUrl = canvas.toDataURL('image/png');
        }
        
        setCompressedUrl(dataUrl);
        
        // 计算压缩后的大小（近似值）
        const base64Length = dataUrl.split(',')[1].length;
        const sizeInBytes = Math.floor((base64Length * 3) / 4);
        setCompressedSize(sizeInBytes);
      };
      img.src = previewUrl;
    } catch (error) {
      console.error('压缩失败:', error);
      alert('图片压缩失败，请重试');
    } finally {
      setIsCompressing(false);
    }
  };

  const downloadCompressed = () => {
    if (!compressedUrl) return;

    const originalName = selectedFile?.name.split('.')[0] || 'image';
    const extension = selectedFile?.type.split('/')[1] || 'jpg';
    
    const link = document.createElement('a');
    link.download = `${originalName}_compressed.${extension}`;
    link.href = compressedUrl;
    link.click();
  };

  const resetCompressor = () => {
    setSelectedFile(null);
    setPreviewUrl('');
    setCompressedUrl('');
    setOriginalSize(0);
    setCompressedSize(0);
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

  const getCompressionRatio = () => {
    if (originalSize === 0 || compressedSize === 0) return 0;
    return Math.round(((originalSize - compressedSize) / originalSize) * 100);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <ImageIcon className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">图片压缩</h1>
          <p className="text-gray-600">在线压缩图片，减小文件大小</p>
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
                    <p><strong>原始大小:</strong> {getFileSize(originalSize)}</p>
                    <p><strong>类型:</strong> {selectedFile.type}</p>
                    {compressedSize > 0 && (
                      <>
                        <p><strong>压缩后大小:</strong> {getFileSize(compressedSize)}</p>
                        <p><strong>压缩率:</strong> {getCompressionRatio()}%</p>
                      </>
                    )}
                  </div>
                  <div className="flex space-x-2 justify-center">
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      更换图片
                    </button>
                    <button
                      onClick={resetCompressor}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      重置
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Compression Settings */}
          {selectedFile && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Settings className="w-5 h-5 mr-2" />
                压缩设置
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    压缩质量: {compressionLevel}%
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={compressionLevel}
                    onChange={(e) => setCompressionLevel(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>高压缩</span>
                    <span>高质量</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      最大宽度: {maxWidth}px
                    </label>
                    <input
                      type="range"
                      min="100"
                      max="4000"
                      step="100"
                      value={maxWidth}
                      onChange={(e) => setMaxWidth(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      最大高度: {maxHeight}px
                    </label>
                    <input
                      type="range"
                      min="100"
                      max="4000"
                      step="100"
                      value={maxHeight}
                      onChange={(e) => setMaxHeight(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <button
                  onClick={compressImage}
                  disabled={isCompressing || !selectedFile}
                  className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {isCompressing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>压缩中...</span>
                    </div>
                  ) : (
                    '开始压缩'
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

          {/* Compressed Preview */}
          {compressedUrl && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">压缩结果</h2>
              <div className="text-center space-y-4">
                <img
                  src={compressedUrl}
                  alt="压缩后的图片"
                  className="max-w-full max-h-64 mx-auto rounded-lg border"
                />
                <div className="text-sm text-gray-600 space-y-1">
                  <p>原始大小: {getFileSize(originalSize)}</p>
                  <p>压缩后大小: {getFileSize(compressedSize)}</p>
                  <p className="text-green-600 font-semibold">压缩率: {getCompressionRatio()}%</p>
                </div>
                <button
                  onClick={downloadCompressed}
                  className="flex items-center space-x-2 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors mx-auto"
                >
                  <Download className="w-4 h-4" />
                  <span>下载压缩图片</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">压缩建议</h3>
        <div className="text-sm text-blue-700 space-y-2">
          <p>• <strong>高质量 (80-100%):</strong> 适合需要保持图片质量的场景</p>
          <p>• <strong>中等质量 (50-80%):</strong> 平衡文件大小和图片质量</p>
          <p>• <strong>高压缩 (10-50%):</strong> 适合网络传输，文件最小</p>
          <p>• 所有处理都在浏览器本地完成，保护您的隐私</p>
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

export default ImageCompressorPage;