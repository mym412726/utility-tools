import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, RefreshCw } from 'lucide-react';

interface TimeZone {
  city: string;
  timezone: string;
  country: string;
}

const timeZones: TimeZone[] = [
  { city: '北京', timezone: 'Asia/Shanghai', country: '中国' },
  { city: '东京', timezone: 'Asia/Tokyo', country: '日本' },
  { city: '纽约', timezone: 'America/New_York', country: '美国' },
  { city: '伦敦', timezone: 'Europe/London', country: '英国' },
  { city: '巴黎', timezone: 'Europe/Paris', country: '法国' },
  { city: '悉尼', timezone: 'Australia/Sydney', country: '澳大利亚' },
  { city: '洛杉矶', timezone: 'America/Los_Angeles', country: '美国' },
  { city: '迪拜', timezone: 'Asia/Dubai', country: '阿联酋' },
];

const WorldClockPage = () => {
  const [times, setTimes] = useState<Record<string, string>>({});
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  const updateTimes = () => {
    const now = new Date();
    setCurrentTime(now);
    
    const newTimes: Record<string, string> = {};
    timeZones.forEach(tz => {
      try {
        const time = new Date(now.toLocaleString("en-US", {timeZone: tz.timezone}));
        newTimes[tz.timezone] = time.toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
      } catch (error) {
        newTimes[tz.timezone] = '时间获取失败';
      }
    });
    setTimes(newTimes);
  };

  useEffect(() => {
    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDate = (timezone: string) => {
    try {
      const date = new Date(currentTime.toLocaleString("en-US", {timeZone: timezone}));
      return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
      });
    } catch (error) {
      return '日期获取失败';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Clock className="w-8 h-8 text-blue-500" />
          <div>
            <h1 className="text-3xl font-bold text-gray-800">世界时间</h1>
            <p className="text-gray-600">实时显示全球主要城市时间</p>
          </div>
        </div>
        <button
          onClick={updateTimes}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>刷新</span>
        </button>
      </div>

      {/* Current Local Time */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">本地时间</h2>
          <div className="text-4xl font-mono font-bold mb-2">
            {currentTime.toLocaleTimeString('zh-CN', { hour12: false })}
          </div>
          <div className="text-lg">
            {currentTime.toLocaleDateString('zh-CN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long'
            })}
          </div>
        </div>
      </div>

      {/* World Clocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {timeZones.map((tz) => (
          <div key={tz.timezone} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{tz.city}</h3>
                <p className="text-sm text-gray-500">{tz.country}</p>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500 mb-1">
                  UTC{new Date().getTimezoneOffset() / -60 >= 0 ? '+' : ''}
                  {new Date().getTimezoneOffset() / -60}
                </div>
              </div>
            </div>
            <div className="text-3xl font-mono font-bold text-gray-800 mb-2">
              {times[tz.timezone] || '加载中...'}
            </div>
            <div className="text-sm text-gray-600">
              {formatDate(tz.timezone)}
            </div>
          </div>
        ))}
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

export default WorldClockPage;