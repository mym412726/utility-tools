import React, { useState, useEffect } from 'react';
import { FileText, Save, Trash2, Download, Copy, Check } from 'lucide-react';

const OnlineNotepadPage: React.FC = () => {
  const [content, setContent] = useState('');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const savedContent = localStorage.getItem('utility_notepad_content');
    if (savedContent) {
      setContent(savedContent);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('utility_notepad_content', content);
    setLastSaved(new Date());
  };

  const handleClear = () => {
    if (window.confirm('确定要清空所有内容吗？')) {
      setContent('');
      localStorage.removeItem('utility_notepad_content');
      setLastSaved(null);
    }
  };

  const handleDownload = () => {
    if (!content) return;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `notepad-${new Date().toISOString().slice(0, 10)}.txt`;
    link.click();
  };

  const handleCopy = () => {
    if (!content) return;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <FileText className="w-8 h-8 text-blue-600" />
          在线记事本
        </h1>
        <p className="text-gray-600">
          随时随地记录灵感，支持本地缓存保存，数据不丢失。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-[70vh]">
        <div className="flex flex-wrap justify-between items-center mb-4 gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={handleSave}
              className="px-4 py-2 flex items-center gap-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Save className="w-4 h-4" />
              保存到本地
            </button>
            <span className="text-sm text-gray-500">
              {lastSaved ? `上次保存: ${lastSaved.toLocaleTimeString()}` : '未保存'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-2 flex items-center gap-1 text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors text-sm"
              title="复制全部"
            >
              {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              {copied ? '已复制' : '复制'}
            </button>
            <button
              onClick={handleDownload}
              className="px-3 py-2 flex items-center gap-1 text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors text-sm"
              title="下载为 TXT"
            >
              <Download className="w-4 h-4" />
              下载
            </button>
            <button
              onClick={handleClear}
              className="px-3 py-2 flex items-center gap-1 text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors text-sm ml-2"
              title="清空内容"
            >
              <Trash2 className="w-4 h-4" />
              清空
            </button>
          </div>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="开始输入您的笔记..."
          className="flex-1 w-full p-4 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-base leading-relaxed"
        />
        <div className="mt-4 flex justify-end text-sm text-gray-500">
          字数: {content.length}
        </div>
      </div>
    </div>
  );
};

export default OnlineNotepadPage;
