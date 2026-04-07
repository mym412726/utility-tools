import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Hash, Clock, Copy, RefreshCw, Check } from 'lucide-react';

const TimestampConverterPage = () => {
  const [timestampInput, setTimestampInput] = useState('');
  const [dateInput, setDateInput] = useState('');
  const [timeInput, setTimeInput] = useState('');
  const [convertedTimestamp, setConvertedTimestamp] = useState('');
  const [convertedDateTime, setConvertedDateTime] = useState('');
  const [timestampFormat, setTimestampFormat] = useState<'seconds' | 'milliseconds'>('seconds');
  const [copied, setCopied] = useState('');

  const convertTimestampToDate = () => {
    if (!timestampInput.trim()) return;

    try {
      const timestamp = parseInt(timestampInput);
      if (isNaN(timestamp)) {
        setConvertedDateTime('无效的时间戳');
        return;
      }

      const date = timestampFormat === 'seconds' 
        ? new Date(timestamp * 1000) 
        : new Date(timestamp);

      if (isNaN(date.getTime())) {
        setConvertedDateTime('无效的时间戳');
        return;
      }

      setConvertedDateTime(date.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }));
    } catch (error) {
      setConvertedDateTime('转换失败');
    }
  };

  const convertDateToTimestamp = () => {
    if (!dateInput || !timeInput) return;

    try {
      const dateTimeString = `${dateInput}T${timeInput}`;
      const date = new Date(dateTimeString);

      if (isNaN(date.getTime())) {
        setConvertedTimestamp('无效的日期时间');
        return;
      }

      const timestamp = timestampFormat === 'seconds' 
        ? Math.floor(date.getTime() / 1000) 
        : date.getTime();

      setConvertedTimestamp(timestamp.toString());
    } catch (error) {
      setConvertedTimestamp('转换失败');
    }
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(''), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const setCurrentTime = () => {
    const now = new Date();
    const isoString = now.toISOString();
    setDateInput(isoString.slice(0, 10));
    setTimeInput(isoString.slice(11, 16));
    
    const timestamp = timestampFormat === 'seconds' 
      ? Math.floor(now.getTime() / 1000) 
      : now.getTime();
    setTimestampInput(timestamp.toString());
  };

  const getCurrentTimestamp = () => {
    const now = new Date();
    return timestampFormat === 'seconds' 
      ? Math.floor(now.getTime() / 1000) 
      : now.getTime();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Hash className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">时间戳转换</h1>
          <p className="text-gray-600">Unix时间戳与日期时间互转</p>
        </div>
      </div>

      {/* Format Selection */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">时间戳格式</h2>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="seconds"
              checked={timestampFormat === 'seconds'}
              onChange={(e) => setTimestampFormat(e.target.value as 'seconds')}
              className="mr-2"
            />
            <span className="text-gray-700">秒级时间戳 (10位)</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="milliseconds"
              checked={timestampFormat === 'milliseconds'}
              onChange={(e) => setTimestampFormat(e.target.value as 'milliseconds')}
              className="mr-2"
            />
            <span className="text-gray-700">毫秒级时间戳 (13位)</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Timestamp to Date */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">时间戳转日期</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  输入时间戳 ({timestampFormat === 'seconds' ? '秒' : '毫秒'})
                </label>
                <input
                  type="number"
                  value={timestampInput}
                  onChange={(e) => setTimestampInput(e.target.value)}
                  placeholder={timestampFormat === 'seconds' ? '例如: 1640995200' : '例如: 1640995200000'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setTimestampInput(getCurrentTimestamp().toString())}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  使用当前时间戳
                </button>
              </div>
              
              <button
                onClick={convertTimestampToDate}
                disabled={!timestampInput.trim()}
                className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                转换为日期
              </button>
              
              {convertedDateTime && (
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-green-800">转换结果</h3>
                    <button
                      onClick={() => copyToClipboard(convertedDateTime, 'datetime')}
                      className="flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm"
                    >
                      {copied === 'datetime' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copied === 'datetime' ? '已复制' : '复制'}</span>
                    </button>
                  </div>
                  <p className="text-green-700">{convertedDateTime}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Date to Timestamp */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">日期转时间戳</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择日期
                </label>
                <input
                  type="date"
                  value={dateInput}
                  onChange={(e) => setDateInput(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  选择时间
                </label>
                <input
                  type="time"
                  value={timeInput}
                  onChange={(e) => setTimeInput(e.target.value)}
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
              
              <button
                onClick={convertDateToTimestamp}
                disabled={!dateInput || !timeInput}
                className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                转换为时间戳
              </button>
              
              {convertedTimestamp && (
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-green-800">转换结果</h3>
                    <button
                      onClick={() => copyToClipboard(convertedTimestamp, 'timestamp')}
                      className="flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm"
                    >
                      {copied === 'timestamp' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copied === 'timestamp' ? '已复制' : '复制'}</span>
                    </button>
                  </div>
                  <p className="text-green-700 font-mono">{convertedTimestamp}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Current Time Display */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">当前时间信息</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-800 mb-2">当前时间戳</h3>
            <div className="flex items-center justify-between">
              <p className="text-blue-700 font-mono text-lg">{getCurrentTimestamp()}</p>
              <button
                onClick={() => copyToClipboard(getCurrentTimestamp().toString(), 'current-timestamp')}
                className="flex items-center space-x-1 px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm"
              >
                {copied === 'current-timestamp' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied === 'current-timestamp' ? '已复制' : '复制'}</span>
              </button>
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-green-800 mb-2">当前日期时间</h3>
            <div className="flex items-center justify-between">
              <p className="text-green-700">{new Date().toLocaleString('zh-CN')}</p>
              <button
                onClick={() => copyToClipboard(new Date().toLocaleString('zh-CN'), 'current-datetime')}
                className="flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm"
              >
                {copied === 'current-datetime' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied === 'current-datetime' ? '已复制' : '复制'}</span>
              </button>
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

export default TimestampConverterPage;