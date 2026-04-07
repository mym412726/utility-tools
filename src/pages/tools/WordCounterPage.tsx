import React, { useState, useEffect } from 'react';
import { Type, Trash2, FileText, Hash, Maximize2, AlignLeft } from 'lucide-react';

const WordCounterPage: React.FC = () => {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({
    charsWithSpaces: 0,
    charsWithoutSpaces: 0,
    chineseChars: 0,
    englishWords: 0,
    numbers: 0,
    lines: 0,
    paragraphs: 0,
    punctuation: 0
  });

  useEffect(() => {
    if (!text) {
      setStats({
        charsWithSpaces: 0,
        charsWithoutSpaces: 0,
        chineseChars: 0,
        englishWords: 0,
        numbers: 0,
        lines: 0,
        paragraphs: 0,
        punctuation: 0
      });
      return;
    }

    const charsWithSpaces = text.length;
    const charsWithoutSpaces = text.replace(/\s/g, '').length;
    const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
    const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;
    const numbers = (text.match(/\d+/g) || []).length;
    const lines = text.split(/\n/).length;
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim() !== '').length;
    const punctuation = (text.match(/[.,\/#!$%\^&\*;:{}=\-_`~()""''[\]【】《》、，。？！；：“”‘’]/g) || []).length;

    setStats({
      charsWithSpaces,
      charsWithoutSpaces,
      chineseChars,
      englishWords,
      numbers,
      lines,
      paragraphs,
      punctuation
    });
  }, [text]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Type className="w-8 h-8 text-blue-600" />
          字数统计
        </h1>
        <p className="text-gray-600">
          实时统计文本的字符数、中文字数、英文单词数、行数和段落数等详细信息。
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <Hash className="w-4 h-4" />
            <span className="text-sm">总字符数(含空格)</span>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.charsWithSpaces}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <Hash className="w-4 h-4" />
            <span className="text-sm">总字符数(不含空格)</span>
          </div>
          <div className="text-2xl font-bold text-gray-800">{stats.charsWithoutSpaces}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <FileText className="w-4 h-4" />
            <span className="text-sm">中文字数</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">{stats.chineseChars}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <Type className="w-4 h-4" />
            <span className="text-sm">英文单词数</span>
          </div>
          <div className="text-2xl font-bold text-green-600">{stats.englishWords}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <Maximize2 className="w-4 h-4" />
            <span className="text-sm">数字个数</span>
          </div>
          <div className="text-2xl font-bold text-orange-600">{stats.numbers}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <AlignLeft className="w-4 h-4" />
            <span className="text-sm">段落数</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">{stats.paragraphs}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <AlignLeft className="w-4 h-4" />
            <span className="text-sm">行数</span>
          </div>
          <div className="text-2xl font-bold text-pink-600">{stats.lines}</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 text-gray-500 mb-2">
            <Hash className="w-4 h-4" />
            <span className="text-sm">标点符号数</span>
          </div>
          <div className="text-2xl font-bold text-teal-600">{stats.punctuation}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-gray-700">文本内容</label>
          <button
            onClick={() => setText('')}
            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="清空文本"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="在此输入或粘贴需要统计的文本..."
          className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-base leading-relaxed"
        />
      </div>
    </div>
  );
};

export default WordCounterPage;
