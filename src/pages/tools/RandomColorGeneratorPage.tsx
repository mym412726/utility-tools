import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Palette, Copy, RefreshCw, Check } from 'lucide-react';

const RandomColorGeneratorPage = () => {
  const [colors, setColors] = useState<string[]>([]);
  const [count, setCount] = useState<number>(6);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateColors = () => {
    const newColors: string[] = [];
    for (let i = 0; i < count; i++) {
      const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
      newColors.push(randomColor.toUpperCase());
    }
    setColors(newColors);
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
      `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})` : null;
  };

  React.useEffect(() => {
    generateColors();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Palette className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">随机颜色生成器</h1>
          <p className="text-gray-600">生成随机的HEX和RGB颜色值</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-4 w-full md:w-auto">
            <label className="text-sm font-medium text-gray-700 whitespace-nowrap">
              生成数量: {count}
            </label>
            <input
              type="range"
              min="1"
              max="20"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full md:w-48"
            />
          </div>
          <button
            onClick={generateColors}
            className="w-full md:w-auto flex items-center justify-center space-x-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>重新生成</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {colors.map((color, index) => (
            <div key={index} className="flex flex-col rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div 
                className="h-32 w-full flex items-center justify-center relative group"
                style={{ backgroundColor: color }}
              >
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button
                    onClick={() => copyToClipboard(color, index)}
                    className="bg-white text-gray-800 px-3 py-1.5 rounded-lg shadow-lg flex items-center space-x-1 text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    {copiedIndex === index ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedIndex === index ? '已复制' : '复制 HEX'}</span>
                  </button>
                </div>
              </div>
              <div className="p-4 bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-semibold text-gray-800">{color}</span>
                </div>
                <div className="text-sm text-gray-500 font-mono">
                  {hexToRgb(color)}
                </div>
              </div>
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

export default RandomColorGeneratorPage;