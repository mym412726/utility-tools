import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileJson, Copy, RefreshCw, Download, ArrowRight, ArrowLeft, Check } from 'lucide-react';

const Base64Page = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const encodeBase64 = () => {
    if (!inputText.trim()) {
      setOutputText('');
      setError('');
      return;
    }

    try {
      const encoded = btoa(unescape(encodeURIComponent(inputText)));
      setOutputText(encoded);
      setError('');
    } catch (err) {
      setError('编码失败: ' + (err as Error).message);
      setOutputText('');
    }
  };

  const decodeBase64 = () => {
    if (!inputText.trim()) {
      setOutputText('');
      setError('');
      return;
    }

    try {
      const decoded = decodeURIComponent(escape(atob(inputText)));
      setOutputText(decoded);
      setError('');
    } catch (err) {
      setError('解码失败: 请检查 Base64 格式是否正确');
      setOutputText('');
    }
  };

  const processText = () => {
    if (mode === 'encode') {
      encodeBase64();
    } else {
      decodeBase64();
    }
  };

  const copyToClipboard = async () => {
    if (!outputText) return;
    
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const clearText = () => {
    setInputText('');
    setOutputText('');
    setError('');
  };

  const swapMode = () => {
    const newMode = mode === 'encode' ? 'decode' : 'encode';
    setMode(newMode);
    setInputText(outputText);
    setOutputText(inputText);
    setError('');
  };

  const downloadResult = () => {
    if (!outputText) return;

    const extension = mode === 'encode' ? 'txt' : 'txt';
    const filename = mode === 'encode' ? `base64_encoded_${Date.now()}.${extension}` : `base64_decoded_${Date.now()}.${extension}`;
    
    const blob = new Blob([outputText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const loadExample = () => {
    if (mode === 'encode') {
      setInputText('Hello, 世界! 这是一个测试。');
    } else {
      setInputText('SGVsbG8sIOS4lueVjCEg5L2g5aW9IOS4gOS4quS8oOa1uy4=');
    }
    setOutputText('');
    setError('');
  };

  const clearFormatting = () => {
    setInputText(inputText.replace(/\s/g, ''));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <FileJson className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Base64 编码解码</h1>
          <p className="text-gray-600">在线进行 Base64 编码和解码</p>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => setMode('encode')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              mode === 'encode'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center space-x-2">
              <ArrowRight className="w-4 h-4" />
              <span>编码</span>
            </div>
          </button>
          
          <button
            onClick={swapMode}
            className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
            title="切换模式"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setMode('decode')}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              mode === 'decode'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>解码</span>
            </div>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {mode === 'encode' ? '输入文本' : '输入 Base64'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {mode === 'encode' ? '要编码的文本' : '要解码的 Base64'}
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={
                    mode === 'encode'
                      ? '请输入要编码的文本...'
                      : '请输入要解码的 Base64 字符串...'
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
                  rows={8}
                />
              </div>
              
              {error && (
                <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={processText}
                  disabled={!inputText.trim()}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {mode === 'encode' ? (
                    <>
                      <ArrowRight className="w-4 h-4" />
                      <span>编码</span>
                    </>
                  ) : (
                    <>
                      <ArrowLeft className="w-4 h-4" />
                      <span>解码</span>
                    </>
                  )}
                </button>
                
                {mode === 'decode' && (
                  <button
                    onClick={clearFormatting}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    清除空格
                  </button>
                )}
                
                <button
                  onClick={clearText}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>清空</span>
                </button>
              </div>
            </div>
          </div>

          {/* Examples */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">示例</h3>
            <div className="space-y-2">
              <button
                onClick={loadExample}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                {mode === 'encode' ? '加载示例文本' : '加载示例 Base64'}
              </button>
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {mode === 'encode' ? 'Base64 结果' : '解码结果'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {mode === 'encode' ? '编码结果' : '解码结果'}
                </label>
                <textarea
                  value={outputText}
                  readOnly
                  placeholder={`${mode === 'encode' ? 'Base64' : '解码'}结果将在这里显示...`}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-sm"
                  rows={8}
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={copyToClipboard}
                  disabled={!outputText}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? '已复制' : '复制结果'}</span>
                </button>
                <button
                  onClick={downloadResult}
                  disabled={!outputText}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>下载</span>
                </button>
              </div>
            </div>
          </div>

          {/* Character Count */}
          {outputText && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">统计信息</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-blue-600 font-semibold">字符数</div>
                  <div className="text-2xl font-bold text-blue-800">{outputText.length}</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-green-600 font-semibold">字节数</div>
                  <div className="text-2xl font-bold text-green-800">
                    {new Blob([outputText]).size}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">使用说明</h3>
        <div className="text-sm text-blue-700 space-y-2">
          <p>• <strong>Base64 编码:</strong> 将文本转换为 Base64 格式，常用于数据传输</p>
          <p>• <strong>Base64 解码:</strong> 将 Base64 格式转换回原始文本</p>
          <p>• 支持 Unicode 字符，包括中文、日文、表情符号等</p>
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

export default Base64Page;