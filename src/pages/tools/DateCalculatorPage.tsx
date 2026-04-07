import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Calculator, Plus, Minus, RotateCcw } from 'lucide-react';

const DateCalculatorPage = () => {
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [days, setDays] = useState<number>(0);
  const [weeks, setWeeks] = useState<number>(0);
  const [months, setMonths] = useState<number>(0);
  const [years, setYears] = useState<number>(0);
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [resultDate, setResultDate] = useState<Date | null>(null);

  const calculateDate = () => {
    if (!startDate) return;

    const date = new Date(startDate);
    
    if (operation === 'add') {
      date.setDate(date.getDate() + days);
      date.setDate(date.getDate() + weeks * 7);
      date.setMonth(date.getMonth() + months);
      date.setFullYear(date.getFullYear() + years);
    } else {
      date.setDate(date.getDate() - days);
      date.setDate(date.getDate() - weeks * 7);
      date.setMonth(date.getMonth() - months);
      date.setFullYear(date.getFullYear() - years);
    }

    setResultDate(date);
  };

  const resetCalculator = () => {
    setStartDate(new Date().toISOString().split('T')[0]);
    setDays(0);
    setWeeks(0);
    setMonths(0);
    setYears(0);
    setOperation('add');
    setResultDate(null);
  };

  const useToday = () => {
    setStartDate(new Date().toISOString().split('T')[0]);
  };

  const addQuickValue = (type: 'days' | 'weeks' | 'months' | 'years', value: number) => {
    switch (type) {
      case 'days':
        setDays(prev => prev + value);
        break;
      case 'weeks':
        setWeeks(prev => prev + value);
        break;
      case 'months':
        setMonths(prev => prev + value);
        break;
      case 'years':
        setYears(prev => prev + value);
        break;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
  };

  const formatDateISO = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const quickCalculations = [
    { label: '1周后', days: 7 },
    { label: '1个月后', months: 1 },
    { label: '3个月后', months: 3 },
    { label: '6个月后', months: 6 },
    { label: '1年后', years: 1 },
    { label: '2年后', years: 2 },
  ];

  const commonDurations = [
    { label: '7天', days: 7 },
    { label: '30天', days: 30 },
    { label: '90天', days: 90 },
    { label: '180天', days: 180 },
    { label: '365天', days: 365 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Calendar className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">日期计算器</h1>
          <p className="text-gray-600">计算日期之间的差值或添加/减去时间</p>
        </div>
      </div>

      {/* Start Date */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">起始日期</h2>
        <div className="flex space-x-4">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={useToday}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            今天
          </button>
        </div>
      </div>

      {/* Operation Selection */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">操作类型</h2>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="add"
              checked={operation === 'add'}
              onChange={(e) => setOperation(e.target.value as 'add')}
              className="mr-2"
            />
            <span className="text-gray-700">增加时间</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="subtract"
              checked={operation === 'subtract'}
              onChange={(e) => setOperation(e.target.value as 'subtract')}
              className="mr-2"
            />
            <span className="text-gray-700">减少时间</span>
          </label>
        </div>
      </div>

      {/* Time Input */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">时间调整</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">天数</label>
            <div className="flex space-x-2">
              <input
                type="number"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value) || 0)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
              />
              <div className="flex flex-col space-y-1">
                <button
                  onClick={() => setDays(prev => prev + 1)}
                  className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs hover:bg-green-200"
                >
                  <Plus className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setDays(prev => Math.max(0, prev - 1))}
                  className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs hover:bg-red-200"
                >
                  <Minus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">周数</label>
            <div className="flex space-x-2">
              <input
                type="number"
                value={weeks}
                onChange={(e) => setWeeks(parseInt(e.target.value) || 0)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
              />
              <div className="flex flex-col space-y-1">
                <button
                  onClick={() => setWeeks(prev => prev + 1)}
                  className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs hover:bg-green-200"
                >
                  <Plus className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setWeeks(prev => Math.max(0, prev - 1))}
                  className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs hover:bg-red-200"
                >
                  <Minus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">月数</label>
            <div className="flex space-x-2">
              <input
                type="number"
                value={months}
                onChange={(e) => setMonths(parseInt(e.target.value) || 0)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
              />
              <div className="flex flex-col space-y-1">
                <button
                  onClick={() => setMonths(prev => prev + 1)}
                  className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs hover:bg-green-200"
                >
                  <Plus className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setMonths(prev => Math.max(0, prev - 1))}
                  className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs hover:bg-red-200"
                >
                  <Minus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">年数</label>
            <div className="flex space-x-2">
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(parseInt(e.target.value) || 0)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                min="0"
              />
              <div className="flex flex-col space-y-1">
                <button
                  onClick={() => setYears(prev => prev + 1)}
                  className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs hover:bg-green-200"
                >
                  <Plus className="w-3 h-3" />
                </button>
                <button
                  onClick={() => setYears(prev => Math.max(0, prev - 1))}
                  className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs hover:bg-red-200"
                >
                  <Minus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">常用时长</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-4">
            {commonDurations.map((duration) => (
              <button
                key={duration.label}
                onClick={() => setDays(duration.days)}
                className="px-3 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors text-sm"
              >
                {duration.label}
              </button>
            ))}
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={calculateDate}
            className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Calculator className="w-5 h-5" />
            <span>计算</span>
          </button>
          
          <button
            onClick={resetCalculator}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>重置</span>
          </button>
        </div>
      </div>

      {/* Result */}
      {resultDate && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">计算结果</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">结果日期</h3>
              <div className="text-xl font-semibold text-gray-800">
                {formatDate(resultDate)}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">ISO格式</h3>
              <div className="text-sm font-mono text-gray-600 bg-gray-50 p-2 rounded">
                {formatDateISO(resultDate)}
              </div>
            </div>
          </div>

          {/* Quick Calculations */}
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-700 mb-3">快速计算</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {quickCalculations.map((calc) => (
                <button
                  key={calc.label}
                  onClick={() => {
                    resetCalculator();
                    if (calc.days) setDays(calc.days);
                    if (calc.months) setMonths(calc.months);
                    if (calc.years) setYears(calc.years);
                  }}
                  className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                >
                  {calc.label}
                </button>
              ))}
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

export default DateCalculatorPage;