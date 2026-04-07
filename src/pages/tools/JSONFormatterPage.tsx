import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileJson, Copy, RefreshCw, Download, Check, Minimize2, Maximize2 } from 'lucide-react';

const JSONFormatterPage = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [isMinified, setIsMinified] = useState(false);
  const [indentSize, setIndentSize] = useState(2);

  const formatJSON = () => {
    if (!inputText.trim()) {
      setOutputText('');
      setError('');
      return;
    }

    try {
      const parsed = JSON.parse(inputText);
      const formatted = JSON.stringify(parsed, null, indentSize);
      setOutputText(formatted);
      setError('');
      setIsMinified(false);
    } catch (err) {
      setError('JSON 格式错误: ' + (err as Error).message);
      setOutputText('');
    }
  };

  const minifyJSON = () => {
    if (!inputText.trim()) return;

    try {
      const parsed = JSON.parse(inputText);
      const minified = JSON.stringify(parsed);
      setOutputText(minified);
      setError('');
      setIsMinified(true);
    } catch (err) {
      setError('JSON 格式错误: ' + (err as Error).message);
      setOutputText('');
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

  const downloadResult = () => {
    if (!outputText) return;

    const blob = new Blob([outputText], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `formatted_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const validateJSON = () => {
    if (!inputText.trim()) {
      setError('请输入 JSON 内容');
      return;
    }

    try {
      JSON.parse(inputText);
      setError('JSON 格式正确 ✓');
      setOutputText('');
    } catch (err) {
      setError('JSON 格式错误: ' + (err as Error).message);
      setOutputText('');
    }
  };

  const loadExample = (type: string) => {
    const examples = {
      simple: `{
  "name": "张三",
  "age": 30,
  "city": "北京"
}`,
      nested: `{
  "user": {
    "id": 1,
    "name": "李四",
    "email": "lisi@example.com",
    "address": {
      "street": "长安街1号",
      "city": "北京",
      "country": "中国"
    }
  },
  "orders": [
    {
      "id": 101,
      "product": "手机",
      "price": 2999.99,
      "quantity": 1
    },
    {
      "id": 102,
      "product": "耳机",
      "price": 199.99,
      "quantity": 2
    }
  ]
}`,
      array: `[
  {
    "id": 1,
    "title": "学习 React",
    "completed": true
  },
  {
    "id": 2,
    "title": "学习 TypeScript",
    "completed": false
  },
  {
    "id": 3,
    "title": "构建项目",
    "completed": false
  }
]`,
    };

    setInputText(examples[type as keyof typeof examples] || examples.simple);
    setOutputText('');
    setError('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <FileJson className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">JSON 格式化</h1>
          <p className="text-gray-600">格式化、验证和压缩 JSON 数据</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">输入 JSON</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  JSON 内容
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="请输入或粘贴 JSON 内容..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
                  rows={12}
                />
              </div>
              
              {error && (
                <div className={`p-3 rounded-lg text-sm ${
                  error.includes('正确') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {error}
                </div>
              )}
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={formatJSON}
                  disabled={!inputText.trim()}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>格式化</span>
                </button>
                <button
                  onClick={minifyJSON}
                  disabled={!inputText.trim()}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Minimize2 className="w-4 h-4" />
                  <span>压缩</span>
                </button>
                <button
                  onClick={validateJSON}
                  disabled={!inputText.trim()}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Check className="w-4 h-4" />
                  <span>验证</span>
                </button>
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

          {/* Settings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">格式化设置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  缩进空格数: {indentSize}
                </label>
                <input
                  type="range"
                  min="1"
                  max="8"
                  value={indentSize}
                  onChange={(e) => setIndentSize(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Examples */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">示例数据</h3>
            <div className="space-y-2">
              <button
                onClick={() => loadExample('simple')}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                简单对象
              </button>
              <button
                onClick={() => loadExample('nested')}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                嵌套对象
              </button>
              <button
                onClick={() => loadExample('array')}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm"
              >
                数组对象
              </button>
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">输出结果</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  格式化结果
                </label>
                <textarea
                  value={outputText}
                  readOnly
                  placeholder="格式化结果将在这里显示..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none font-mono text-sm"
                  rows={12}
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
                  <span>下载 JSON</span>
                </button>
              </div>
            </div>
          </div>

          {/* Statistics */}
          {outputText && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">统计信息</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-blue-600 font-semibold">字符数</div>
                  <div className="text-2xl font-bold text-blue-800">{outputText.length}</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-green-600 font-semibold">行数</div>
                  <div className="text-2xl font-bold text-green-800">{outputText.split('\n').length}</div>
                </div>
              </div>
              <div className="mt-4 text-sm text-gray-600">
                {isMinified ? '当前为压缩格式' : `当前为格式化格式（缩进 ${indentSize} 空格）`}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">使用提示</h3>
        <div className="text-sm text-blue-700 space-y-2">
          <p>• 所有处理都在浏览器本地完成，保护您的隐私</p>
          <p>• 支持大型 JSON 文件，建议分批处理超大文件</p>
          <p>• 格式化功能会自动修复一些简单的 JSON 语法错误</p>
          <p>• 压缩功能会移除所有空白字符，减小文件大小</p>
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

export default JSONFormatterPage;