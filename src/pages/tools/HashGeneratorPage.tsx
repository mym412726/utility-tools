import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Hash, Copy, Check } from 'lucide-react';
import CryptoJS from 'crypto-js';

const HashGeneratorPage = () => {
  const [input, setInput] = useState<string>('');
  const [hashes, setHashes] = useState<Record<string, string>>({
    MD5: '',
    SHA1: '',
    SHA256: '',
    SHA512: '',
    SHA3: '',
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const calculateHashes = (text: string) => {
    if (!text) {
      setHashes({ MD5: '', SHA1: '', SHA256: '', SHA512: '', SHA3: '' });
      return;
    }
    
    setHashes({
      MD5: CryptoJS.MD5(text).toString(),
      SHA1: CryptoJS.SHA1(text).toString(),
      SHA256: CryptoJS.SHA256(text).toString(),
      SHA512: CryptoJS.SHA512(text).toString(),
      SHA3: CryptoJS.SHA3(text).toString(),
    });
  };

  useEffect(() => {
    calculateHashes(input);
  }, [input]);

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Hash className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">哈希生成器</h1>
          <p className="text-gray-600">计算字符串的各种哈希值（MD5, SHA等）</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            输入文本
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="在此输入要计算哈希的文本..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-32"
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">哈希结果</h2>
          {Object.entries(hashes).map(([key, value]) => (
            <div key={key} className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-bold text-gray-700">
                  {key}
                </label>
                <button
                  onClick={() => copyToClipboard(value, key)}
                  disabled={!value}
                  className="flex items-center space-x-1 px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 disabled:opacity-50 transition-colors text-xs"
                >
                  {copiedKey === key ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey === key ? '已复制' : '复制'}</span>
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={value}
                placeholder={input ? '计算中...' : '等待输入'}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg font-mono text-sm text-gray-600"
              />
            </div>
          ))}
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

export default HashGeneratorPage;