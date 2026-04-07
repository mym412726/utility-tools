import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlignLeft, Copy, RefreshCw, Check } from 'lucide-react';
import { loremIpsum } from 'lorem-ipsum';

const LoremIpsumGeneratorPage = () => {
  const [count, setCount] = useState<number>(3);
  const [format, setFormat] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [output, setOutput] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const generateText = () => {
    const text = loremIpsum({
      count: count,
      format: 'plain',
      units: format,
      paragraphLowerBound: 3,
      paragraphUpperBound: 7,
      sentenceLowerBound: 5,
      sentenceUpperBound: 15,
    });
    
    setOutput(text);
  };

  const copyToClipboard = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  React.useEffect(() => {
    generateText();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <AlignLeft className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Lorem Ipsum 生成器</h1>
          <p className="text-gray-600">生成用于排版测试的占位文本</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">生成设置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  生成类型
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={format === 'paragraphs'}
                      onChange={() => setFormat('paragraphs')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">段落 (Paragraphs)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={format === 'sentences'}
                      onChange={() => setFormat('sentences')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">句子 (Sentences)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={format === 'words'}
                      onChange={() => setFormat('words')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">单词 (Words)</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  数量: {count}
                </label>
                <input
                  type="range"
                  min="1"
                  max={format === 'words' ? 500 : 50}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <button
                onClick={generateText}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>生成</span>
              </button>
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">生成结果</h2>
              <button
                onClick={copyToClipboard}
                disabled={!output}
                className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 transition-colors text-sm"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '已复制' : '复制结果'}</span>
              </button>
            </div>
            
            <div className="flex-1">
              <textarea
                value={output}
                readOnly
                className="w-full h-full min-h-[400px] p-4 bg-gray-50 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
              />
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

export default LoremIpsumGeneratorPage;