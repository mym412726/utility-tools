import React, { useState } from 'react';
import { Image as ImageIcon, Download, RefreshCw, AlertCircle } from 'lucide-react';

const Base64ToImagePage: React.FC = () => {
  const [base64, setBase64] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string>('');

  const handleConvert = () => {
    setError('');
    setImageUrl(null);
    if (!base64.trim()) {
      setError('请输入 Base64 编码');
      return;
    }

    let validBase64 = base64.trim();
    if (!validBase64.startsWith('data:image/')) {
      // 尝试自动补全前缀
      validBase64 = `data:image/png;base64,${validBase64}`;
    }

    const img = new Image();
    img.onload = () => {
      setImageUrl(validBase64);
    };
    img.onerror = () => {
      setError('无效的 Base64 图片数据');
    };
    img.src = validBase64;
  };

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.download = `base64-image-${Date.now()}.png`;
      link.href = imageUrl;
      link.click();
    }
  };

  const reset = () => {
    setBase64('');
    setImageUrl(null);
    setError('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <ImageIcon className="w-8 h-8 text-blue-600" />
          Base64 转图片
        </h1>
        <p className="text-gray-600">
          将 Base64 编码字符串还原为图片文件，支持预览和下载。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            输入 Base64 字符串 (可以包含或不包含 data:image/...;base64, 前缀)
          </label>
          <textarea
            value={base64}
            onChange={(e) => setBase64(e.target.value)}
            placeholder="在此粘贴 Base64 编码..."
            className={`w-full h-48 p-4 border rounded-lg text-sm font-mono resize-none outline-none focus:ring-2 
              ${error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
          />
          {error && (
            <div className="text-red-500 text-sm flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
          
          <div className="flex justify-end gap-3">
            <button
              onClick={reset}
              className="px-4 py-2 flex items-center gap-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              清空
            </button>
            <button
              onClick={handleConvert}
              className="px-6 py-2 flex items-center gap-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <ImageIcon className="w-4 h-4" />
              转换图片
            </button>
          </div>
        </div>

        {imageUrl && (
          <div className="mt-8 pt-8 border-t space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">预览结果</h3>
              <button
                onClick={handleDownload}
                className="px-4 py-2 flex items-center gap-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                下载图片
              </button>
            </div>
            <div className="flex justify-center bg-gray-50 border border-gray-200 rounded-lg p-6 min-h-[200px]">
              <img src={imageUrl} alt="Decoded from base64" className="max-h-96 object-contain shadow-sm" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Base64ToImagePage;
