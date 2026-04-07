import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Play, Pause, RotateCcw, Copy, Check } from 'lucide-react';

const CountdownTimerPage = () => {
  const [targetDate, setTargetDate] = useState<string>('');
  const [targetTime, setTargetTime] = useState<string>('');
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number}>({days: 0, hours: 0, minutes: 0, seconds: 0});
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [copied, setCopied] = useState<string>('');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const presetDurations = [
    { label: '1分钟', minutes: 1 },
    { label: '5分钟', minutes: 5 },
    { label: '10分钟', minutes: 10 },
    { label: '30分钟', minutes: 30 },
    { label: '1小时', minutes: 60 },
    { label: '2小时', minutes: 120 },
    { label: '6小时', minutes: 360 },
    { label: '12小时', minutes: 720 },
    { label: '24小时', minutes: 1440 },
  ];

  const quickDates = [
    { label: '今晚 23:59', date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], time: '23:59' },
    { label: '明天中午 12:00', date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0], time: '12:00' },
    { label: '本周末', date: new Date(Date.now() + (6 - new Date().getDay()) * 24 * 60 * 60 * 1000).toISOString().split('T')[0], time: '00:00' },
    { label: '下周一', date: new Date(Date.now() + (8 - new Date().getDay()) * 24 * 60 * 60 * 1000).toISOString().split('T')[0], time: '09:00' },
  ];

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        calculateTimeLeft();
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, targetDate, targetTime]);

  const calculateTimeLeft = () => {
    if (!targetDate || !targetTime) return;

    const target = new Date(`${targetDate}T${targetTime}`);
    const now = new Date();
    const difference = target.getTime() - now.getTime();

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
      setIsFinished(false);
    } else {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      setIsFinished(true);
      setIsActive(false);
    }
  };

  const startTimer = () => {
    if (!targetDate || !targetTime) {
      alert('请选择目标日期和时间');
      return;
    }
    
    const target = new Date(`${targetDate}T${targetTime}`);
    if (target <= new Date()) {
      alert('目标时间必须晚于当前时间');
      return;
    }
    
    setIsActive(true);
    setIsFinished(false);
    calculateTimeLeft();
  };

  const pauseTimer = () => {
    setIsActive(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsFinished(false);
    setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    setTargetDate('');
    setTargetTime('');
  };

  const setPresetDuration = (minutes: number) => {
    const target = new Date(Date.now() + minutes * 60 * 1000);
    setTargetDate(target.toISOString().split('T')[0]);
    setTargetTime(target.toTimeString().slice(0, 5));
  };

  const setQuickDate = (date: string, time: string) => {
    setTargetDate(date);
    setTargetTime(time);
  };

  const copyCountdown = (format: string) => {
    let text = '';
    switch (format) {
      case 'full':
        text = `${timeLeft.days}天 ${timeLeft.hours}小时 ${timeLeft.minutes}分钟 ${timeLeft.seconds}秒`;
        break;
      case 'short':
        text = `${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`;
        break;
      case 'total':
        const totalSeconds = timeLeft.days * 86400 + timeLeft.hours * 3600 + timeLeft.minutes * 60 + timeLeft.seconds;
        text = totalSeconds.toString();
        break;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(format);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Clock className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">倒计时工具</h1>
          <p className="text-gray-600">设置倒计时，精确到秒</p>
        </div>
      </div>

      {/* Countdown Display */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-6">
            {isFinished ? '⏰ 时间到！' : '⏱️ 倒计时'}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold">{timeLeft.days}</div>
              <div className="text-lg opacity-90">天</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold">{timeLeft.hours}</div>
              <div className="text-lg opacity-90">小时</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold">{timeLeft.minutes}</div>
              <div className="text-lg opacity-90">分钟</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-6xl font-bold">{timeLeft.seconds}</div>
              <div className="text-lg opacity-90">秒</div>
            </div>
          </div>
          
          {/* Copy Options */}
          {timeLeft.days > 0 || timeLeft.hours > 0 || timeLeft.minutes > 0 || timeLeft.seconds > 0 ? (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => copyCountdown('full')}
                className="px-3 py-1 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-colors text-sm"
              >
                {copied === 'full' ? <Check className="w-4 h-4 inline mr-1" /> : <Copy className="w-4 h-4 inline mr-1" />}
                复制完整格式
              </button>
              <button
                onClick={() => copyCountdown('short')}
                className="px-3 py-1 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-colors text-sm"
              >
                {copied === 'short' ? <Check className="w-4 h-4 inline mr-1" /> : <Copy className="w-4 h-4 inline mr-1" />}
                复制简写格式
              </button>
              <button
                onClick={() => copyCountdown('total')}
                className="px-3 py-1 bg-white bg-opacity-20 text-white rounded-lg hover:bg-opacity-30 transition-colors text-sm"
              >
                {copied === 'total' ? <Check className="w-4 h-4 inline mr-1" /> : <Copy className="w-4 h-4 inline mr-1" />}
                复制总秒数
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">设置倒计时</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              目标日期
            </label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              目标时间
            </label>
            <input
              type="time"
              value={targetTime}
              onChange={(e) => setTargetTime(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          {!isActive ? (
            <button
              onClick={startTimer}
              className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Play className="w-5 h-5" />
              <span>开始倒计时</span>
            </button>
          ) : (
            <button
              onClick={pauseTimer}
              className="flex items-center space-x-2 px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              <Pause className="w-5 h-5" />
              <span>暂停</span>
            </button>
          )}
          
          <button
            onClick={resetTimer}
            className="flex items-center space-x-2 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>重置</span>
          </button>
        </div>

        {/* Preset Durations */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">快速设置时长</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {presetDurations.map((preset) => (
              <button
                key={preset.label}
                onClick={() => setPresetDuration(preset.minutes)}
                className="px-3 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors text-sm"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Dates */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">快速设置日期</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickDates.map((quick) => (
              <button
                key={quick.label}
                onClick={() => setQuickDate(quick.date, quick.time)}
                className="px-3 py-2 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors text-sm text-left"
              >
                {quick.label}
              </button>
            ))}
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

export default CountdownTimerPage;