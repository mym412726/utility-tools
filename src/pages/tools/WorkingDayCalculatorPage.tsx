import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Calculator, RotateCcw } from 'lucide-react';

const WorkingDayCalculatorPage = () => {
  const [startDate, setStartDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState<string>(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [includeWeekends, setIncludeWeekends] = useState<boolean>(false);
  const [holidays, setHolidays] = useState<string>('');
  const [result, setResult] = useState<{ totalDays: number; workingDays: number; weekendDays: number; holidayDays: number } | null>(null);

  const isWeekend = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday
  };

  const isHoliday = (date: Date, holidayList: Date[]) => {
    return holidayList.some(holiday => 
      holiday.getFullYear() === date.getFullYear() &&
      holiday.getMonth() === date.getMonth() &&
      holiday.getDate() === date.getDate()
    );
  };

  const parseHolidays = (holidayString: string): Date[] => {
    if (!holidayString.trim()) return [];
    
    return holidayString.split('\n')
      .map(line => line.trim())
      .filter(line => line)
      .map(line => {
        try {
          return new Date(line);
        } catch {
          return null;
        }
      })
      .filter((date): date is Date => date !== null && !isNaN(date.getTime()));
  };

  const calculateWorkingDays = () => {
    if (!startDate || !endDate) return;

    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start > end) {
      alert('开始日期不能晚于结束日期');
      return;
    }

    const holidayList = parseHolidays(holidays);
    let totalDays = 0;
    let workingDays = 0;
    let weekendDays = 0;
    let holidayDays = 0;

    const current = new Date(start);
    while (current <= end) {
      totalDays++;
      
      if (isWeekend(current)) {
        if (includeWeekends) {
          workingDays++;
        } else {
          weekendDays++;
        }
      } else if (isHoliday(current, holidayList)) {
        holidayDays++;
        if (includeWeekends) {
          workingDays++;
        }
      } else {
        workingDays++;
      }
      
      current.setDate(current.getDate() + 1);
    }

    setResult({ totalDays, workingDays, weekendDays, holidayDays });
  };

  const resetCalculator = () => {
    setStartDate(new Date().toISOString().split('T')[0]);
    setEndDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
    setIncludeWeekends(false);
    setHolidays('');
    setResult(null);
  };

  const useThisWeek = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    setStartDate(startOfWeek.toISOString().split('T')[0]);
    setEndDate(endOfWeek.toISOString().split('T')[0]);
  };

  const useThisMonth = () => {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    setStartDate(startOfMonth.toISOString().split('T')[0]);
    setEndDate(endOfMonth.toISOString().split('T')[0]);
  };

  const addCommonHolidays = () => {
    const currentYear = new Date().getFullYear();
    const commonHolidays = [
      `${currentYear}-01-01`, // 元旦
      `${currentYear}-02-11`, // 春节（示例日期，实际日期每年不同）
      `${currentYear}-02-12`, // 春节
      `${currentYear}-02-13`, // 春节
      `${currentYear}-04-05`, // 清明节（示例）
      `${currentYear}-05-01`, // 劳动节
      `${currentYear}-06-14`, // 端午节（示例）
      `${currentYear}-09-21`, // 中秋节（示例）
      `${currentYear}-10-01`, // 国庆节
      `${currentYear}-10-02`, // 国庆节
      `${currentYear}-10-03`, // 国庆节
    ];
    
    setHolidays(commonHolidays.join('\n'));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Calendar className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">工作日计算器</h1>
          <p className="text-gray-600">计算两个日期之间的工作日天数</p>
        </div>
      </div>

      {/* Date Selection */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">日期范围</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              开始日期
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              结束日期
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={useThisWeek}
            className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors text-sm"
          >
            本周
          </button>
          <button
            onClick={useThisMonth}
            className="px-4 py-2 bg-green-100 text-green-800 rounded-lg hover:bg-green-200 transition-colors text-sm"
          >
            本月
          </button>
        </div>
      </div>

      {/* Options */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">计算选项</h2>
        
        <div className="space-y-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={includeWeekends}
              onChange={(e) => setIncludeWeekends(e.target.checked)}
              className="mr-2"
            />
            <span className="text-gray-700">包含周末（周六、周日）</span>
          </label>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              节假日（每行一个日期，格式：YYYY-MM-DD）
            </label>
            <textarea
              value={holidays}
              onChange={(e) => setHolidays(e.target.value)}
              placeholder="2024-01-01\n2024-02-10\n2024-02-11\n2024-02-12"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                onClick={addCommonHolidays}
                className="px-3 py-1 bg-purple-100 text-purple-800 rounded text-sm hover:bg-purple-200 transition-colors"
              >
                添加常见节假日
              </button>
              <span className="text-xs text-gray-500">
                提示：节假日将被排除在工作日之外
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={calculateWorkingDays}
            className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Calculator className="w-5 h-5" />
            <span>计算工作日</span>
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

      {/* Results */}
      {result && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">计算结果</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{result.totalDays}</div>
              <div className="text-sm text-blue-800">总天数</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600">{result.workingDays}</div>
              <div className="text-sm text-green-800">工作日</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">{result.weekendDays}</div>
              <div className="text-sm text-purple-800">周末天数</div>
            </div>
            
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600">{result.holidayDays}</div>
              <div className="text-sm text-orange-800">节假日天数</div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">日期范围</h3>
            <div className="text-sm text-gray-600">
              {formatDate(startDate)} 至 {formatDate(endDate)}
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

export default WorkingDayCalculatorPage;