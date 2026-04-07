import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Hash, Copy, RefreshCw, Check } from 'lucide-react';

const RandomNumberGeneratorPage = () => {
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [count, setCount] = useState<number>(1);
  const [unique, setUnique] = useState<boolean>(false);
  const [numbers, setNumbers] = useState<number[]>([]);
  const [copiedAll, setCopiedAll] = useState(false);

  const generateNumbers = () => {
    if (min >= max) {
      alert('最小值必须小于最大值');
      return;
    }

    if (unique && max - min + 1 < count) {
      alert('在当前范围内无法生成足够的不重复数字');
      return;
    }

    const newNumbers: number[] = [];
    let attempts = 0;
    const maxAttempts = count * 10; // 防止死循环

    while (newNumbers.length < count && attempts < maxAttempts) {
      const num = Math.floor(Math.random() * (max - min + 1)) + min;
      if (!unique || !newNumbers.includes(num)) {
        newNumbers.push(num);
      }
      attempts++;
    }

    setNumbers(newNumbers);
  };

  const copyToClipboard = async () => {
    if (numbers.length === 0) return;
    try {
      await navigator.clipboard.writeText(numbers.join(', '));
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  React.useEffect(() => {
    generateNumbers();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Hash className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">随机数生成器</h1>
          <p className="text-gray-600">生成指定范围内的随机数字</p>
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
                  最小值
                </label>
                <input
                  type="number"
                  value={min}
                  onChange={(e) => setMin(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  最大值
                </label>
                <input
                  type="number"
                  value={max}
                  onChange={(e) => setMax(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  生成数量: {count}
                </label>
                <input
                  type="range"
                  min="1"
                  max="1000"
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={unique}
                    onChange={(e) => setUnique(e.target.checked)}
                    className="mr-2 rounded text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-gray-700">结果不重复</span>
                </label>
              </div>

              <button
                onClick={generateNumbers}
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
                disabled={numbers.length === 0}
                className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 transition-colors text-sm"
              >
                {copiedAll ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                <span>{copiedAll ? '已复制' : '复制结果'}</span>
              </button>
            </div>
            
            <div className="flex-1 bg-gray-50 rounded-lg p-4 overflow-y-auto max-h-[500px]">
              {numbers.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {numbers.map((num, index) => (
                    <div
                      key={index}
                      className="px-3 py-2 bg-white border border-gray-200 rounded-lg shadow-sm text-gray-800 font-mono text-lg"
                    >
                      {num}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  点击左侧生成按钮生成随机数
                </div>
              )}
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

export default RandomNumberGeneratorPage;