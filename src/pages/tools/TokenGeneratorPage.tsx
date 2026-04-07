import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Key, Copy, RefreshCw, Check } from 'lucide-react';

const TokenGeneratorPage = () => {
  const [length, setLength] = useState<number>(32);
  const [includeUppercase, setIncludeUppercase] = useState<boolean>(true);
  const [includeLowercase, setIncludeLowercase] = useState<boolean>(true);
  const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(false);
  const [customChars, setCustomChars] = useState<string>('');
  const [token, setToken] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generateToken = () => {
    let charset = '';
    if (customChars) {
      charset = customChars;
    } else {
      if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
      if (includeNumbers) charset += '0123456789';
      if (includeSymbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    }

    if (!charset) {
      alert('请选择至少一种字符类型或输入自定义字符');
      return;
    }

    let result = '';
    const charsetLength = charset.length;
    // 使用 crypto API 以获得更好的随机性
    const randomValues = new Uint32Array(length);
    window.crypto.getRandomValues(randomValues);
    
    for (let i = 0; i < length; i++) {
      result += charset[randomValues[i] % charsetLength];
    }
    
    setToken(result);
  };

  const copyToClipboard = async () => {
    if (!token) return;
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  React.useEffect(() => {
    generateToken();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Key className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Token生成器</h1>
          <p className="text-gray-600">生成安全的随机字符串、API密钥或访问令牌</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">生成设置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Token长度: {length}
                </label>
                <input
                  type="range"
                  min="8"
                  max="512"
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                  <span>8</span>
                  <span>512</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  包含字符
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeUppercase}
                      onChange={(e) => setIncludeUppercase(e.target.checked)}
                      disabled={!!customChars}
                      className="mr-2 rounded text-blue-500 focus:ring-blue-500 disabled:opacity-50"
                    />
                    <span className={`text-gray-700 ${customChars ? 'opacity-50' : ''}`}>大写字母 (A-Z)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeLowercase}
                      onChange={(e) => setIncludeLowercase(e.target.checked)}
                      disabled={!!customChars}
                      className="mr-2 rounded text-blue-500 focus:ring-blue-500 disabled:opacity-50"
                    />
                    <span className={`text-gray-700 ${customChars ? 'opacity-50' : ''}`}>小写字母 (a-z)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeNumbers}
                      onChange={(e) => setIncludeNumbers(e.target.checked)}
                      disabled={!!customChars}
                      className="mr-2 rounded text-blue-500 focus:ring-blue-500 disabled:opacity-50"
                    />
                    <span className={`text-gray-700 ${customChars ? 'opacity-50' : ''}`}>数字 (0-9)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={includeSymbols}
                      onChange={(e) => setIncludeSymbols(e.target.checked)}
                      disabled={!!customChars}
                      className="mr-2 rounded text-blue-500 focus:ring-blue-500 disabled:opacity-50"
                    />
                    <span className={`text-gray-700 ${customChars ? 'opacity-50' : ''}`}>特殊符号 (@#$...)</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  自定义字符集 (可选)
                </label>
                <input
                  type="text"
                  value={customChars}
                  onChange={(e) => setCustomChars(e.target.value)}
                  placeholder="例如: ABCDEF0123456789"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="mt-1 text-xs text-gray-500">输入后将忽略上方勾选的字符集</p>
              </div>

              <button
                onClick={generateToken}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>生成Token</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">生成结果</h2>
              <button
                onClick={copyToClipboard}
                disabled={!token}
                className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 transition-colors text-sm"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '已复制' : '复制结果'}</span>
              </button>
            </div>
            
            <div className="flex-1 bg-gray-50 rounded-lg p-6 flex items-center justify-center border border-gray-200">
              <p className="font-mono text-xl text-gray-800 break-all text-center select-all w-full">
                {token}
              </p>
            </div>
            
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h3 className="text-sm font-semibold text-blue-800 mb-2">安全提示</h3>
              <p className="text-sm text-blue-700">
                此工具使用浏览器的 Crypto API (<code>window.crypto.getRandomValues</code>) 来生成强随机性的字符串，适合用作密码、API Key、访问令牌等安全用途。所有生成过程都在您的浏览器本地完成，不会传输到任何服务器。
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          to="/tools/generator-tools"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>返回生成工具</span>
        </Link>
      </div>
    </div>
  );
};

export default TokenGeneratorPage;