import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Shuffle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RandomDecisionToolPage: React.FC = () => {
  const navigate = useNavigate();
  const [options, setOptions] = useState<string[]>(['吃饭', '睡觉', '打游戏', '看书']);
  const [newOption, setNewOption] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const handleAddOption = () => {
    if (newOption.trim() && !options.includes(newOption.trim())) {
      setOptions([...options, newOption.trim()]);
      setNewOption('');
    }
  };

  const handleRemoveOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleDecide = () => {
    if (options.length === 0) return;
    
    setIsSpinning(true);
    setResult(null);

    let count = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      setResult(options[Math.floor(Math.random() * options.length)]);
      count++;
      if (count >= maxSpins) {
        clearInterval(interval);
        setIsSpinning(false);
        setResult(options[Math.floor(Math.random() * options.length)]);
      }
    }, 100);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={() => navigate('/utility-tools')}
          className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold">随机决策工具</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
          <h2 className="text-lg font-semibold mb-4">选项列表</h2>
          
          <div className="flex space-x-2 mb-4">
            <input
              type="text"
              value={newOption}
              onChange={(e) => setNewOption(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddOption()}
              placeholder="输入新选项..."
              className="flex-1 px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddOption}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <ul className="space-y-2 max-h-64 overflow-y-auto">
            {options.map((option, index) => (
              <li
                key={index}
                className="flex items-center justify-between px-4 py-2 bg-zinc-50 rounded-lg"
              >
                <span>{option}</span>
                <button
                  onClick={() => handleRemoveOption(index)}
                  className="text-red-500 hover:bg-red-50 p-1 rounded transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
            {options.length === 0 && (
              <li className="text-center text-zinc-500 py-4">暂无选项，请添加</li>
            )}
          </ul>
          
          <div className="mt-4 pt-4 border-t border-zinc-100">
            <button
               onClick={() => setOptions([])}
               className="text-sm text-red-600 hover:text-red-700"
            >
              清空所有选项
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex flex-col items-center justify-center min-h-[300px]">
          <div className={`text-4xl font-bold mb-8 text-center min-h-[3rem] ${isSpinning ? 'animate-pulse text-blue-600' : 'text-zinc-800'}`}>
            {result || '点击按钮开始'}
          </div>

          <button
            onClick={handleDecide}
            disabled={options.length === 0 || isSpinning}
            className="flex items-center space-x-2 px-8 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            <Shuffle className="w-6 h-6" />
            <span>帮我决定</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RandomDecisionToolPage;
