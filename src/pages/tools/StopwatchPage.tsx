import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Play, Pause, RotateCcw, Copy, Check, Flag } from 'lucide-react';

const StopwatchPage = () => {
  const [time, setTime] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [copied, setCopied] = useState<string>('');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isRunning) {
      startTimeRef.current = Date.now() - pausedTimeRef.current;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTimeRef.current);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      pausedTimeRef.current = time;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, time]);

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((milliseconds % 1000) / 10);

    return {
      minutes: minutes.toString().padStart(2, '0'),
      seconds: seconds.toString().padStart(2, '0'),
      centiseconds: centiseconds.toString().padStart(2, '0')
    };
  };

  const startStopwatch = () => {
    setIsRunning(true);
  };

  const pauseStopwatch = () => {
    setIsRunning(false);
  };

  const resetStopwatch = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    pausedTimeRef.current = 0;
  };

  const recordLap = () => {
    if (isRunning) {
      setLaps(prev => [time, ...prev]);
    }
  };

  const copyTime = (format: string) => {
    const { minutes, seconds, centiseconds } = formatTime(time);
    let text = '';
    
    switch (format) {
      case 'full':
        text = `${minutes}:${seconds}.${centiseconds}`;
        break;
      case 'seconds':
        text = (time / 1000).toFixed(2);
        break;
      case 'milliseconds':
        text = time.toString();
        break;
    }
    
    navigator.clipboard.writeText(text);
    setCopied(format);
    setTimeout(() => setCopied(''), 2000);
  };

  const formatLapTime = (lapTime: number, index: number) => {
    const { minutes, seconds, centiseconds } = formatTime(lapTime);
    const lapNumber = laps.length - index;
    
    if (index === 0) {
      return `${lapNumber}. ${minutes}:${seconds}.${centiseconds}`;
    }
    
    const lapDifference = lapTime - laps[index - 1];
    const diffFormatted = formatTime(lapDifference);
    return `${lapNumber}. ${minutes}:${seconds}.${centiseconds} (+${diffFormatted.minutes}:${diffFormatted.seconds}.${diffFormatted.centiseconds})`;
  };

  const { minutes, seconds, centiseconds } = formatTime(time);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Clock className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">秒表</h1>
          <p className="text-gray-600">精确计时，支持计次功能</p>
        </div>
      </div>

      {/* Stopwatch Display */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white">
        <div className="text-center">
          <div className="text-6xl md:text-8xl font-mono font-bold mb-4">
            {minutes}:{seconds}<span className="text-4xl md:text-6xl opacity-70">.{centiseconds}</span>
          </div>
          <div className="text-lg opacity-90">
            {time === 0 ? '准备开始' : isRunning ? '计时中...' : '已暂停'}
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">控制面板</h2>
        
        <div className="flex flex-wrap gap-4 mb-6">
          {!isRunning ? (
            <button
              onClick={startStopwatch}
              className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              <Play className="w-5 h-5" />
              <span>开始</span>
            </button>
          ) : (
            <button
              onClick={pauseStopwatch}
              className="flex items-center space-x-2 px-6 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors"
            >
              <Pause className="w-5 h-5" />
              <span>暂停</span>
            </button>
          )}
          
          <button
            onClick={recordLap}
            disabled={!isRunning}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Flag className="w-5 h-5" />
            <span>计次</span>
          </button>
          
          <button
            onClick={resetStopwatch}
            className="flex items-center space-x-2 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>重置</span>
          </button>
        </div>

        {/* Copy Options */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => copyTime('full')}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {copied === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied === 'full' ? '已复制' : '复制时间'}</span>
          </button>
          
          <button
            onClick={() => copyTime('seconds')}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {copied === 'seconds' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied === 'seconds' ? '已复制' : '复制秒数'}</span>
          </button>
          
          <button
            onClick={() => copyTime('milliseconds')}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {copied === 'milliseconds' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied === 'milliseconds' ? '已复制' : '复制毫秒'}</span>
          </button>
        </div>
      </div>

      {/* Lap Times */}
      {laps.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">计次记录</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {laps.map((lap, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-mono text-sm text-gray-800">
                  {formatLapTime(lap, index)}
                </span>
                <span className="text-xs text-gray-500">
                  #{laps.length - index}
                </span>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <div className="text-sm text-blue-800">
              <strong>总计次：</strong> {laps.length} 次
            </div>
          </div>
        </div>
      )}

      {/* Statistics */}
      {time > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">统计信息</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{minutes}</div>
              <div className="text-sm text-blue-800">分钟</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{seconds}</div>
              <div className="text-sm text-green-800">秒</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{centiseconds}</div>
              <div className="text-sm text-purple-800">百分秒</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{laps.length}</div>
              <div className="text-sm text-orange-800">计次</div>
            </div>
          </div>
        </div>
      )}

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

export default StopwatchPage;