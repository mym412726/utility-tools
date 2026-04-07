import React, { useState } from 'react';
import { Type, Copy, Check, Trash2 } from 'lucide-react';

const CaseConverterPage: React.FC = () => {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toUpperCase = () => setText(text.toUpperCase());
  const toLowerCase = () => setText(text.toLowerCase());
  const toTitleCase = () => {
    setText(
      text.replace(
        /\w\S*/g,
        (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
      )
    );
  };
  const toSentenceCase = () => {
    setText(
      text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, (c) => c.toUpperCase())
    );
  };
  const toToggleCase = () => {
    setText(
      text.split('').map(c => 
        c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()
      ).join('')
    );
  };
  const toCamelCase = () => {
    setText(
      text.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
        return index === 0 ? word.toLowerCase() : word.toUpperCase();
      }).replace(/\s+/g, '')
    );
  };
  const toSnakeCase = () => {
    setText(
      text.replace(/\W+(.)/g, (match, chr) => {
        return chr.toUpperCase();
      }).replace(/^\w/, c => c.toLowerCase())
    );
  };
  const toKebabCase = () => {
    setText(
      text
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[\s_]+/g, '-')
        .toLowerCase()
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Type className="w-8 h-8 text-blue-600" />
          大小写转换
        </h1>
        <p className="text-gray-600">
          快速转换英文字母的大小写格式，支持大写、小写、首字母大写、驼峰命名等多种格式。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
        <div className="flex flex-wrap gap-2 justify-center pb-4 border-b border-gray-100">
          <button onClick={toUpperCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            全部大写 (UPPERCASE)
          </button>
          <button onClick={toLowerCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            全部小写 (lowercase)
          </button>
          <button onClick={toTitleCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            单词首字母大写 (Title Case)
          </button>
          <button onClick={toSentenceCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            句子首字母大写 (Sentence case)
          </button>
          <button onClick={toToggleCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            大小写反转 (tOGGLE cASE)
          </button>
          <button onClick={toCamelCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            小驼峰 (camelCase)
          </button>
          <button onClick={toSnakeCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            蛇形命名 (snake_case)
          </button>
          <button onClick={toKebabCase} className="px-4 py-2 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 border border-gray-200 rounded-lg transition-colors text-sm font-medium">
            短横线命名 (kebab-case)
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
            placeholder="在此输入需要转换格式的英文文本..."
            className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-base leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
};

export default CaseConverterPage;
