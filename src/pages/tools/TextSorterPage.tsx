import React, { useState } from 'react';
import { AlignLeft, Copy, Check, Trash2, ArrowDownAZ, ArrowUpZA } from 'lucide-react';

const TextSorterPage: React.FC = () => {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sortLines = (asc: boolean) => {
    if (!text) return;
    const lines = text.split('\n');
    lines.sort((a, b) => {
      return asc ? a.localeCompare(b, 'zh-CN') : b.localeCompare(a, 'zh-CN');
    });
    setText(lines.join('\n'));
  };

  const sortLength = (asc: boolean) => {
    if (!text) return;
    const lines = text.split('\n');
    lines.sort((a, b) => {
      return asc ? a.length - b.length : b.length - a.length;
    });
    setText(lines.join('\n'));
  };

  const reverseLines = () => {
    if (!text) return;
    setText(text.split('\n').reverse().join('\n'));
  };

  const shuffleLines = () => {
    if (!text) return;
    const lines = text.split('\n');
    for (let i = lines.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lines[i], lines[j]] = [lines[j], lines[i]];
    }
    setText(lines.join('\n'));
  };

  const removeDuplicates = () => {
    if (!text) return;
    const lines = text.split('\n');
    setText([...new Set(lines)].join('\n'));
  };

  const removeEmptyLines = () => {
    if (!text) return;
    const lines = text.split('\n');
    setText(lines.filter(line => line.trim() !== '').join('\n'));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <AlignLeft className="w-8 h-8 text-blue-600" />
          文本排序与去重
        </h1>
        <p className="text-gray-600">
          按字母顺序、长度、随机排序多行文本，并支持去重和清理空行。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        <div className="flex flex-wrap gap-2 justify-center pb-4 border-b border-gray-100">
          <button onClick={() => sortLines(true)} className="px-4 py-2 flex items-center gap-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            <ArrowDownAZ className="w-4 h-4" />
            字母升序 (A-Z)
          </button>
          <button onClick={() => sortLines(false)} className="px-4 py-2 flex items-center gap-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            <ArrowUpZA className="w-4 h-4" />
            字母降序 (Z-A)
          </button>
          <button onClick={() => sortLength(true)} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            按长度升序
          </button>
          <button onClick={() => sortLength(false)} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            按长度降序
          </button>
          <button onClick={reverseLines} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            倒序排列
          </button>
          <button onClick={shuffleLines} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            随机打乱
          </button>
          <div className="w-full h-px bg-transparent my-1"></div>
          <button onClick={removeDuplicates} className="px-4 py-2 bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors text-sm font-medium">
            去除重复行
          </button>
          <button onClick={removeEmptyLines} className="px-4 py-2 bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200 rounded-lg transition-colors text-sm font-medium">
            删除空行
          </button>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700">文本内容 (每行一条记录)</label>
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
            placeholder="在此输入需要处理的多行文本..."
            className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-base leading-relaxed whitespace-pre"
          />
        </div>
      </div>
    </div>
  );
};

export default TextSorterPage;
