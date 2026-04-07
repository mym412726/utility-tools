import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Barcode, Download, Copy, Check } from 'lucide-react';
import JsBarcode from 'jsbarcode';

const BarcodePage = () => {
  const [inputText, setInputText] = useState('');
  const [barcodeUrl, setBarcodeUrl] = useState('');
  const [format, setFormat] = useState('CODE128');
  const [width, setWidth] = useState(2);
  const [height, setHeight] = useState(100);
  const [copied, setCopied] = useState(false);

  const generateBarcode = () => {
    if (!inputText.trim()) return;

    try {
      const canvas = document.createElement('canvas');
      JsBarcode(canvas, inputText, {
        format: format,
        width: width,
        height: height,
        displayValue: true,
        fontSize: 14,
        textMargin: 2,
        margin: 10,
      });
      
      setBarcodeUrl(canvas.toDataURL('image/png'));
    } catch (error) {
      console.error('生成条码失败:', error);
      alert('生成条码失败，请检查输入内容是否有效');
    }
  };

  const downloadBarcode = () => {
    if (!barcodeUrl) return;

    const link = document.createElement('a');
    link.download = `barcode-${Date.now()}.png`;
    link.href = barcodeUrl;
    link.click();
  };

  const copyToClipboard = async () => {
    if (!inputText) return;
    
    try {
      await navigator.clipboard.writeText(inputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const barcodeFormats = [
    { value: 'CODE128', label: 'CODE128 (推荐)' },
    { value: 'CODE39', label: 'CODE39' },
    { value: 'EAN13', label: 'EAN-13' },
    { value: 'EAN8', label: 'EAN-8' },
    { value: 'UPC', label: 'UPC-A' },
    { value: 'ITF14', label: 'ITF-14' },
    { value: 'MSI', label: 'MSI' },
    { value: 'pharmacode', label: 'Pharmacode' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Barcode className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">条码生成器</h1>
          <p className="text-gray-600">生成各种格式的条码</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">输入内容</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  条码内容
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="请输入要生成条码的内容..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={3}
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? '已复制' : '复制'}</span>
                </button>
                <button
                  onClick={generateBarcode}
                  disabled={!inputText.trim()}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  生成条码
                </button>
              </div>
            </div>
          </div>

          {/* Customization Options */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">自定义选项</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  条码格式
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {barcodeFormats.map((formatOption) => (
                    <option key={formatOption.value} value={formatOption.value}>
                      {formatOption.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    条码宽度: {width}px
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="0.5"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    条码高度: {height}px
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    step="10"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Format Information */}
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-800 mb-2">格式说明</h3>
            <div className="text-xs text-blue-700 space-y-1">
              <p><strong>CODE128:</strong> 支持数字、字母和特殊字符，最常用</p>
              <p><strong>EAN-13:</strong> 13位数字，用于商品条码</p>
              <p><strong>UPC-A:</strong> 12位数字，美国商品条码</p>
              <p><strong>CODE39:</strong> 支持数字、字母和部分特殊字符</p>
            </div>
          </div>
        </div>

        {/* Barcode Display */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">条码预览</h2>
            <div className="flex flex-col items-center space-y-4">
              {barcodeUrl ? (
                <>
                  <div className="border-2 border-gray-200 rounded-lg p-4 bg-white">
                    <img
                      src={barcodeUrl}
                      alt="生成的条码"
                      className="max-w-full h-auto"
                      style={{ maxWidth: '400px' }}
                    />
                  </div>
                  <div className="text-sm text-gray-600 text-center">
                    <p>格式: {format}</p>
                    <p>尺寸: {width} × {height} px</p>
                  </div>
                  <button
                    onClick={downloadBarcode}
                    className="flex items-center space-x-2 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>下载条码</span>
                  </button>
                </>
              ) : (
                <div className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Barcode className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>输入内容并点击生成条码</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">快速操作</h3>
            <div className="space-y-2">
              <button
                onClick={() => setInputText('123456789012')}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                示例: EAN-13 商品条码
              </button>
              <button
                onClick={() => setInputText('ABC123')}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                示例: CODE128 字母数字
              </button>
              <button
                onClick={() => setInputText(Math.random().toString(36).substring(2, 8).toUpperCase())}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                生成随机内容
              </button>
            </div>
          </div>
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

export default BarcodePage;
