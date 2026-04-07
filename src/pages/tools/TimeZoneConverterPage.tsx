import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Clock, Globe, RefreshCw, Copy, Check } from 'lucide-react';

interface TimeZone {
  city: string;
  timezone: string;
  country: string;
  offset: string;
}

const timeZones: TimeZone[] = [
  { city: '北京', timezone: 'Asia/Shanghai', country: '中国', offset: 'UTC+8' },
  { city: '东京', timezone: 'Asia/Tokyo', country: '日本', offset: 'UTC+9' },
  { city: '首尔', timezone: 'Asia/Seoul', country: '韩国', offset: 'UTC+9' },
  { city: '新加坡', timezone: 'Asia/Singapore', country: '新加坡', offset: 'UTC+8' },
  { city: '迪拜', timezone: 'Asia/Dubai', country: '阿联酋', offset: 'UTC+4' },
  { city: '莫斯科', timezone: 'Europe/Moscow', country: '俄罗斯', offset: 'UTC+3' },
  { city: '伦敦', timezone: 'Europe/London', country: '英国', offset: 'UTC+0' },
  { city: '巴黎', timezone: 'Europe/Paris', country: '法国', offset: 'UTC+1' },
  { city: '柏林', timezone: 'Europe/Berlin', country: '德国', offset: 'UTC+1' },
  { city: '罗马', timezone: 'Europe/Rome', country: '意大利', offset: 'UTC+1' },
  { city: '纽约', timezone: 'America/New_York', country: '美国', offset: 'UTC-5' },
  { city: '洛杉矶', timezone: 'America/Los_Angeles', country: '美国', offset: 'UTC-8' },
  { city: '芝加哥', timezone: 'America/Chicago', country: '美国', offset: 'UTC-6' },
  { city: '多伦多', timezone: 'America/Toronto', country: '加拿大', offset: 'UTC-5' },
  { city: '温哥华', timezone: 'America/Vancouver', country: '加拿大', offset: 'UTC-8' },
  { city: '悉尼', timezone: 'Australia/Sydney', country: '澳大利亚', offset: 'UTC+10' },
  { city: '墨尔本', timezone: 'Australia/Melbourne', country: '澳大利亚', offset: 'UTC+10' },
  { city: '奥克兰', timezone: 'Pacific/Auckland', country: '新西兰', offset: 'UTC+12' }
];

const TimeZoneConverterPage = () => {
  const [sourceTimeZone, setSourceTimeZone] = useState('Asia/Shanghai');
  const [targetTimeZone, setTargetTimeZone] = useState('America/New_York');
  const [sourceDateTime, setSourceDateTime] = useState('');
  const [convertedTime, setConvertedTime] = useState('');
  const [copied, setCopied] = useState(false);

  const convertTime = () => {
    if (!sourceDateTime) return;

    try {
      const sourceDate = new Date(sourceDateTime);
      
      // 转换到目标时区
      const targetDate = new Date(sourceDate.toLocaleString("en-US", {timeZone: targetTimeZone}));
      const sourceLocalDate = new Date(sourceDate.toLocaleString("en-US", {timeZone: sourceTimeZone}));
      
      // 计算时差
      const timeDiff = targetDate.getTime() - sourceLocalDate.getTime();
      const finalDate = new Date(sourceDate.getTime() + timeDiff);
      
      setConvertedTime(finalDate.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }));
    } catch (error) {
      console.error('时区转换失败:', error);
      setConvertedTime('转换失败，请检查输入时间');
    }
  };

  const copyResult = async () => {
    if (!convertedTime) return;
    
    try {
      await navigator.clipboard.writeText(convertedTime);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const getCurrentTime = (timezone: string) => {
    try {
      return new Date().toLocaleString('zh-CN', {
        timeZone: timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    } catch (error) {
      return '时间获取失败';
    }
  };

  const setCurrentTime = () => {
    const now = new Date();
    setSourceDateTime(now.toISOString().slice(0, 16));
    convertTime();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <ArrowLeftRight className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">时区转换</h1>
          <p className="text-gray-600">不同时区之间的时间转换</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Source Time Zone */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">源时区</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择时区
                </label>
                <select
                  value={sourceTimeZone}
                  onChange={(e) => setSourceTimeZone(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {timeZones.map((tz) => (
                    <option key={tz.timezone} value={tz.timezone}>
                      {tz.city} ({tz.country}) - {tz.offset}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择时间
                </label>
                <input
                  type="datetime-local"
                  value={sourceDateTime}
                  onChange={(e) => setSourceDateTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={setCurrentTime}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  使用当前时间
                </button>
              </div>
              
              {sourceDateTime && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="text-sm font-semibold text-blue-800 mb-2">当前时间</h3>
                  <p className="text-blue-700">{getCurrentTime(sourceTimeZone)}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Target Time Zone */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">目标时区</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择目标时区
                </label>
                <select
                  value={targetTimeZone}
                  onChange={(e) => setTargetTimeZone(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {timeZones.map((tz) => (
                    <option key={tz.timezone} value={tz.timezone}>
                      {tz.city} ({tz.country}) - {tz.offset}
                    </option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={convertTime}
                disabled={!sourceDateTime}
                className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                转换时间
              </button>
              
              {convertedTime && (
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-green-800">转换结果</h3>
                    <button
                      onClick={copyResult}
                      className="flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm"
                    >
                      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? '已复制' : '复制'}</span>
                    </button>
                  </div>
                  <p className="text-green-700 font-mono">{convertedTime}</p>
                </div>
              )}
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-gray-800 mb-2">目标时区当前时间</h3>
                <p className="text-gray-700">{getCurrentTime(targetTimeZone)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Conversions */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">快速转换</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => {
              setSourceTimeZone('Asia/Shanghai');
              setTargetTimeZone('America/New_York');
              setCurrentTime();
            }}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
          >
            <div className="font-semibold text-gray-800">北京 → 纽约</div>
            <div className="text-sm text-gray-600">中国标准时间到美国东部时间</div>
          </button>
          
          <button
            onClick={() => {
              setSourceTimeZone('America/New_York');
              setTargetTimeZone('Asia/Shanghai');
              setCurrentTime();
            }}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
          >
            <div className="font-semibold text-gray-800">纽约 → 北京</div>
            <div className="text-sm text-gray-600">美国东部时间到中国标准时间</div>
          </button>
          
          <button
            onClick={() => {
              setSourceTimeZone('Europe/London');
              setTargetTimeZone('Asia/Shanghai');
              setCurrentTime();
            }}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
          >
            <div className="font-semibold text-gray-800">伦敦 → 北京</div>
            <div className="text-sm text-gray-600">格林威治标准时间到中国标准时间</div>
          </button>
          
          <button
            onClick={() => {
              setSourceTimeZone('Asia/Shanghai');
              setTargetTimeZone('Europe/London');
              setCurrentTime();
            }}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
          >
            <div className="font-semibold text-gray-800">北京 → 伦敦</div>
            <div className="text-sm text-gray-600">中国标准时间到格林威治标准时间</div>
          </button>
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

export default TimeZoneConverterPage;