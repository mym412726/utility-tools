import React, { useState } from 'react';
import { Eraser, Copy, Check, Trash2 } from 'lucide-react';

const TextCleanerPage: React.FC = () => {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const trimSpaces = () => {
    setText(text.split('\n').map(line => line.trim()).join('\n'));
  };

  const removeAllSpaces = () => {
    setText(text.replace(/\s+/g, ''));
  };

  const removeExtraSpaces = () => {
    setText(text.replace(/[ \t]+/g, ' '));
  };

  const removeEmptyLines = () => {
    setText(text.replace(/^\s*[\r\n]/gm, ''));
  };

  const removeHTMLTags = () => {
    setText(text.replace(/<[^>]*>?/gm, ''));
  };

  const extractNumbers = () => {
    setText((text.match(/\d+/g) || []).join('\n'));
  };

  const extractEmails = () => {
    const emails = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi);
    setText((emails || []).join('\n'));
  };

  const extractURLs = () => {
    const urls = text.match(/https?:\/\/[^\s]+/g);
    setText((urls || []).join('\n'));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Eraser className="w-8 h-8 text-blue-600" />
          文本清洗与提取
        </h1>
        <p className="text-gray-600">
          清理多余空格、空行、HTML 标签，提取数字、邮箱和 URL 链接。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        <div className="flex flex-wrap gap-2 justify-center pb-4 border-b border-gray-100">
          <button onClick={trimSpaces} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            去除行首尾空格
          </button>
          <button onClick={removeExtraSpaces} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            去除多余空格
          </button>
          <button onClick={removeAllSpaces} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            去除所有空白字符
          </button>
          <button onClick={removeEmptyLines} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            删除空行
          </button>
          <button onClick={removeHTMLTags} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            移除 HTML 标签
          </button>
          <div className="w-full h-px bg-transparent my-1"></div>
          <button onClick={extractNumbers} className="px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 rounded-lg transition-colors text-sm font-medium">
            提取数字
          </button>
          <button onClick={extractEmails} className="px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 rounded-lg transition-colors text-sm font-medium">
            提取邮箱
          </button>
          <button onClick={extractURLs} className="px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 border border-green-200 rounded-lg transition-colors text-sm font-medium">
            提取链接 (URL)
          </button>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">文本内容</label>
            <div className="flex gap-2">
              <button
                onClick={() => setText('')}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="清空"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="复制"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span className="text-sm">{copied ? '已复制' : '复制'}</span>
              </button>
            </div>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="在此输入需要清理或提取的文本..."
            className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-base leading-relaxed whitespace-pre-wrap"
          />
        </div>
      </div>
    </div>
  );
};

export default TextCleanerPage;
