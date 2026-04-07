import React, { useState } from 'react';
import { Upload, FileCode, Copy, Check } from 'lucide-react';

const ImageToBase64Page: React.FC = () => {
  const [base64, setBase64] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setBase64(reader.result as string);
        setCopied(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(base64);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <FileCode className="w-8 h-8 text-blue-600" />
          图片转 Base64
        </h1>
        <p className="text-gray-600">
          将图片文件转换为 Base64 编码字符串，方便在 HTML/CSS 中直接使用。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
          <Upload className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">点击或拖拽上传图片</p>
          <label className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
            选择图片
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>

        {base64 && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">转换结果 (Data URI 格式)</h3>
              <button
                onClick={handleCopy}
                className="px-4 py-2 flex items-center gap-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? '已复制' : '复制代码'}
              </button>
            </div>
            <textarea
              value={base64}
              readOnly
              className="w-full h-48 p-4 border border-gray-300 rounded-lg bg-gray-50 text-sm font-mono text-gray-600 resize-none outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex justify-center bg-gray-50 border rounded-lg p-4">
              <img src={base64} alt="Preview" className="max-h-64 object-contain shadow-sm" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageToBase64Page;
