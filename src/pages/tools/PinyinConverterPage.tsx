import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Type, Copy, RefreshCw, Download, Volume2, Check } from 'lucide-react';
import { pinyin } from 'pinyin-pro';

const PinyinConverterPage = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [toneType, setToneType] = useState<'symbol' | 'num' | 'none'>('symbol');
  const [vMode, setVMode] = useState<'withV' | 'withU'>('withV');
  const [copied, setCopied] = useState(false);

  const convertToPinyin = () => {
    if (!inputText.trim()) return;

    try {
      const result = pinyin(inputText, {
        toneType: toneType,
        v: vMode === 'withV',
        type: 'array',
      });
      
      const formattedResult = result.join(' ');
      setOutputText(formattedResult);
    } catch (error) {
      console.error('拼音转换失败:', error);
      setOutputText('转换失败，请检查输入内容');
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
  };

  const speakText = () => {
    if (!outputText) return;
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(inputText);
      utterance.lang = 'zh-CN';
      speechSynthesis.speak(utterance);
    } else {
      alert('您的浏览器不支持语音播放功能');
    }
  };

  const quickExamples = [
    '你好世界',
    '中华人民共和国',
    '北京是中国的首都',
    '学而时习之，不亦说乎',
    '春江潮水连海平，海上明月共潮生',
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Type className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">简中转拼音</h1>
          <p className="text-gray-600">将简体中文转换为拼音，支持多种格式</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">输入中文</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  简体中文
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="请输入要转换的中文内容..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={6}
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={speakText}
                  disabled={!inputText.trim()}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>朗读</span>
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
            <h2 className="text-xl font-semibold text-gray-800 mb-4">转换设置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  音调显示方式
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="symbol"
                      checked={toneType === 'symbol'}
                      onChange={(e) => setToneType(e.target.value as 'symbol')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">符号声调 (mā má mǎ mà)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="num"
                      checked={toneType === 'num'}
                      onChange={(e) => setToneType(e.target.value as 'num')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">数字声调 (ma1 ma2 ma3 ma4)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="none"
                      checked={toneType === 'none'}
                      onChange={(e) => setToneType(e.target.value as 'none')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">无声调 (ma)</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ü 音处理方式
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="withV"
                      checked={vMode === 'withV'}
                      onChange={(e) => setVMode(e.target.value as 'withV')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">使用 v 代替 ü (nv lü)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="withU"
                      checked={vMode === 'withU'}
                      onChange={(e) => setVMode(e.target.value as 'withU')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">保持 ü (nü lü)</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <button
                onClick={convertToPinyin}
                disabled={!inputText.trim()}
                className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                转换为拼音
              </button>
            </div>
          </div>

          {/* Quick Examples */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">示例文本</h3>
            <div className="space-y-2">
              {quickExamples.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setInputText(example)}
                  className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">拼音结果</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  转换结果
                </label>
                <textarea
                  value={outputText}
                  readOnly
                  placeholder="拼音将在这里显示..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 resize-none"
                  rows={6}
                />
              </div>
              
              <div className="flex space-x-2">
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

          {/* Format Info */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">格式说明</h3>
            <div className="text-sm text-blue-700 space-y-2">
              <p>• <strong>符号声调:</strong> 使用声调符号，如 mā má mǎ mà</p>
              <p>• <strong>数字声调:</strong> 使用数字表示声调，如 ma1 ma2 ma3 ma4</p>
              <p>• <strong>无声调:</strong> 不显示声调，如 ma</p>
              <p>• <strong>ü 音处理:</strong> 可以选择使用 v 或保持 ü 的形式</p>
            </div>
          </div>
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

const downloadResult = () => {
  const outputText = (document.querySelector('textarea[readonly]') as HTMLTextAreaElement)?.value;
  if (!outputText) return;

  const blob = new Blob([outputText], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `pinyin_${Date.now()}.txt`;
  link.click();
  URL.revokeObjectURL(url);
};

export default PinyinConverterPage;