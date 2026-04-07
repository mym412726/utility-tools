import React, { useState } from 'react';
import { Link2, ArrowRightLeft, Copy, Check, Trash2 } from 'lucide-react';

const URLEncoderDecoderPage: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const handleProcess = (text: string, currentMode: 'encode' | 'decode') => {
    if (!text) {
      setOutputText('');
      return;
    }
    
    try {
      if (currentMode === 'encode') {
        setOutputText(encodeURIComponent(text));
      } else {
        setOutputText(decodeURIComponent(text));
      }
    } catch (e) {
      setOutputText('解析错误：无效的格式');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setInputText(text);
    handleProcess(text, mode);
  };

  const toggleMode = () => {
    const newMode = mode === 'encode' ? 'decode' : 'encode';
    setMode(newMode);
    handleProcess(inputText, newMode);
  };

  const handleCopy = () => {
    if (!outputText) return;
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Link2 className="w-8 h-8 text-blue-600" />
          URL 编码/解码
        </h1>
        <p className="text-gray-600">
          对 URL 及其参数进行安全编码或解码还原。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 text-lg font-medium text-gray-700 bg-gray-50 px-4 py-2 rounded-lg border">
            <span className={mode === 'encode' ? 'text-blue-600' : ''}>文本 (明文)</span>
            <button 
              onClick={toggleMode}
              className="p-2 hover:bg-gray-200 rounded-full transition-colors flex items-center gap-2"
              title="切换模式"
            >
              <ArrowRightLeft className="w-5 h-5" />
              <span className="text-sm font-normal text-gray-500">
                {mode === 'encode' ? '编码' : '解码'}
              </span>
            </button>
            <span className={mode === 'decode' ? 'text-blue-600' : ''}>URL (编码)</span>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={handleClear}
              className="px-4 py-2 flex items-center gap-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              清空
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 flex items-center gap-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '已复制' : '复制结果'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              输入 ({mode === 'encode' ? '明文' : 'URL编码'})
            </label>
            <textarea
              value={inputText}
              onChange={handleInputChange}
              placeholder={mode === 'encode' ? '在此输入需要编码的明文...' : '在此输入需要解码的URL编码串...'}
              className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none font-mono text-sm leading-relaxed break-all"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              结果 ({mode === 'encode' ? 'URL编码' : '明文'})
            </label>
            <textarea
              value={outputText}
              readOnly
              placeholder="结果将显示在这里..."
              className="w-full h-96 p-4 border border-gray-200 rounded-lg bg-gray-50 outline-none resize-none font-mono text-sm leading-relaxed break-all text-gray-800"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default URLEncoderDecoderPage;
