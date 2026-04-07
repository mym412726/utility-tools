import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight, RefreshCw } from 'lucide-react';

const TimeDifferenceCalculatorPage = () => {
  const [startDate, setStartDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endDate, setEndDate] = useState('');
  const [endTime, setEndTime] = useState('');
  const [result, setResult] = useState<string>('');
  const [unit, setUnit] = useState<'days' | 'hours' | 'minutes' | 'seconds'>('hours');

  const calculateDifference = () => {
    if (!startDate || !endDate) {
      alert('请选择开始和结束日期');
      return;
    }

    const start = new Date(`${startDate}T${startTime || '00:00'}`);
    const end = new Date(`${endDate}T${endTime || '00:00'}`);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      alert('请输入有效的时间');
      return;
    }

    if (end < start) {
      alert('结束时间必须晚于开始时间');
      return;
    }

    const diffMs = end.getTime() - start.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    let resultText = '';
    switch (unit) {
      case 'days':
        resultText = `${diffDays} 天`;
        break;
      case 'hours':
        resultText = `${diffHours} 小时`;
        break;
      case 'minutes':
        resultText = `${diffMinutes} 分钟`;
        break;
      case 'seconds':
        resultText = `${diffSeconds} 秒`;
        break;
    }

    // 详细分解
    const totalDays = diffDays;
    const remainingHours = diffHours % 24;
    const remainingMinutes = diffMinutes % 60;
    const remainingSeconds = diffSeconds % 60;

    const detailedResult = `${totalDays} 天 ${remainingHours} 小时 ${remainingMinutes} 分钟 ${remainingSeconds} 秒`;

    setResult(`${resultText} (${detailedResult})`);
  };

  const setCurrentTime = (type: 'start' | 'end') => {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toTimeString().slice(0, 5);

    if (type === 'start') {
      setStartDate(dateStr);
      setStartTime(timeStr);
    } else {
      setEndDate(dateStr);
      setEndTime(timeStr);
    }
  };

  const quickPresets = [
    { label: '1小时后', hours: 1 },
    { label: '2小时后', hours: 2 },
    { label: '6小时后', hours: 6 },
    { label: '12小时后', hours: 12 },
    { label: '1天后', hours: 24 },
    { label: '3天后', hours: 72 },
    { label: '1周后', hours: 168 },
  ];

  const applyPreset = (hours: number) => {
    const now = new Date();
    const future = new Date(now.getTime() + hours * 60 * 60 * 1000);
    
    setStartDate(now.toISOString().split('T')[0]);
    setStartTime(now.toTimeString().slice(0, 5));
    setEndDate(future.toISOString().split('T')[0]);
    setEndTime(future.toTimeString().slice(0, 5));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Clock className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">时间差计算</h1>
          <p className="text-gray-600">计算两个时间点之间的差值</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">开始时间</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  日期
                </label>
                <div className="flex space-x-2">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => setCurrentTime('start')}
                    className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    现在
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  时间
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">结束时间</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  日期
                </label>
                <div className="flex space-x-2">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => setCurrentTime('end')}
                    className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    现在
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  时间
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">快速预设</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickPresets.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => applyPreset(preset.hours)}
                  className="px-3 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors text-sm"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Settings and Result */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">计算设置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  结果单位
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as 'days' | 'hours' | 'minutes' | 'seconds')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="days">天</option>
                  <option value="hours">小时</option>
                  <option value="minutes">分钟</option>
                  <option value="seconds">秒</option>
                </select>
              </div>
              
              <button
                onClick={calculateDifference}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
                <span>计算时间差</span>
              </button>
            </div>
          </div>

          {/* Result */}
          {result && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">计算结果</h2>
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-lg font-semibold text-blue-800 mb-2">
                  时间差：
                </div>
                <div className="text-blue-700">
                  {result}
                </div>
              </div>
            </div>
          )}

          {/* Tips */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">使用提示</h3>
            <div className="text-sm text-blue-700 space-y-2">
              <p>• 支持计算任意两个时间点之间的差值</p>
              <p>• 可以选择不同的结果单位（天、小时、分钟、秒）</p>
              <p>• 使用快速预设快速设置常见的时间间隔</p>
              <p>• 所有计算都在浏览器本地完成，保护您的隐私</p>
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

export default TimeDifferenceCalculatorPage;