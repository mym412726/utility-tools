import React, { useState } from 'react';
import { ArrowLeft, Users, Check, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DrawLotsToolPage: React.FC = () => {
  const navigate = useNavigate();
  const [participants, setParticipants] = useState<string>('张三\n李四\n王五\n赵六');
  const [winnersCount, setWinnersCount] = useState<number>(1);
  const [winners, setWinners] = useState<string[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDraw = () => {
    const list = participants.split('\n').map(p => p.trim()).filter(p => p);
    if (list.length === 0 || winnersCount <= 0 || winnersCount > list.length) {
      alert('请输入有效的名单和抽取人数');
      return;
    }

    setIsDrawing(true);
    setWinners([]);

    setTimeout(() => {
      const shuffled = [...list].sort(() => 0.5 - Math.random());
      setWinners(shuffled.slice(0, winnersCount));
      setIsDrawing(false);
    }, 1000);
  };

  const handleReset = () => {
    setWinners([]);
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
        <h1 className="text-2xl font-bold">抽签工具</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              参与人员名单 (每行一个)
            </label>
            <textarea
              value={participants}
              onChange={(e) => setParticipants(e.target.value)}
              className="w-full h-48 px-4 py-3 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="张三&#10;李四&#10;王五"
            />
            <p className="text-sm text-zinc-500 mt-2">
              当前共 {participants.split('\n').filter(p => p.trim()).length} 人
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">
              抽取人数
            </label>
            <input
              type="number"
              min="1"
              max={participants.split('\n').filter(p => p.trim()).length || 1}
              value={winnersCount}
              onChange={(e) => setWinnersCount(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              onClick={handleDraw}
              disabled={isDrawing}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              <Users className="w-5 h-5" />
              <span>{isDrawing ? '抽取中...' : '开始抽签'}</span>
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-3 border border-zinc-300 text-zinc-700 rounded-lg hover:bg-zinc-50 transition-colors flex items-center space-x-2"
            >
              <RefreshCw className="w-5 h-5" />
              <span>重置</span>
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
          <h2 className="text-lg font-semibold mb-6 flex items-center space-x-2">
            <Check className="w-5 h-5 text-green-500" />
            <span>中签结果</span>
          </h2>
          
          {isDrawing ? (
            <div className="flex items-center justify-center h-48">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : winners.length > 0 ? (
            <div className="space-y-3">
              {winners.map((winner, index) => (
                <div
                  key={index}
                  className="flex items-center p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 font-medium text-lg animate-in slide-in-from-left"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <span className="w-8 h-8 flex items-center justify-center bg-green-200 rounded-full text-green-700 mr-4 text-sm">
                    {index + 1}
                  </span>
                  {winner}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-zinc-400">
              <Users className="w-12 h-12 mb-4 opacity-50" />
              <p>点击"开始抽签"获取结果</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DrawLotsToolPage;
