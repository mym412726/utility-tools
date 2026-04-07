import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Calculator, Gift, RotateCcw } from 'lucide-react';

const AgeCalculatorPage = () => {
  const [birthDate, setBirthDate] = useState<string>('');
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    totalWeeks: number;
    nextBirthday: Date | null;
    daysUntilNextBirthday: number;
    zodiac: string;
  } | null>(null);

  const zodiacSigns = [
    '摩羯座', '水瓶座', '双鱼座', '白羊座', '金牛座', '双子座',
    '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座'
  ];

  const getZodiacSign = (date: Date): string => {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return '水瓶座';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return '双鱼座';
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return '白羊座';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return '金牛座';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) return '双子座';
    if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) return '巨蟹座';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return '狮子座';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return '处女座';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) return '天秤座';
    if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) return '天蝎座';
    if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) return '射手座';
    return '摩羯座';
  };

  const getChineseZodiac = (year: number): string => {
    const animals = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];
    return animals[(year - 4) % 12];
  };

  const calculateAge = () => {
    if (!birthDate) {
      alert('请选择出生日期');
      return;
    }

    const birth = new Date(birthDate);
    const target = new Date(targetDate);
    
    if (birth > target) {
      alert('出生日期不能晚于目标日期');
      return;
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    // 调整月份和天数
    if (months < 0) {
      years--;
      months += 12;
    }
    
    if (days < 0) {
      months--;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }

    // 计算总天数
    const totalDays = Math.floor((target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);

    // 计算下一个生日
    let nextBirthday = new Date(target.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < target) {
      nextBirthday = new Date(target.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    
    const daysUntilNextBirthday = Math.floor((nextBirthday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));

    const zodiac = getZodiacSign(birth);
    const chineseZodiac = getChineseZodiac(birth.getFullYear());

    setResult({
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      nextBirthday,
      daysUntilNextBirthday,
      zodiac
    });
  };

  const resetCalculator = () => {
    setBirthDate('');
    setTargetDate(new Date().toISOString().split('T')[0]);
    setResult(null);
  };

  const useToday = () => {
    setTargetDate(new Date().toISOString().split('T')[0]);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
  };

  const presetBirthDates = [
    { label: '2000年1月1日', date: '2000-01-01' },
    { label: '1990年1月1日', date: '1990-01-01' },
    { label: '1980年1月1日', date: '1980-01-01' },
    { label: '2010年1月1日', date: '2010-01-01' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Calendar className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">年龄计算器</h1>
          <p className="text-gray-600">精确计算年龄，包括星座和生肖</p>
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">输入信息</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              出生日期
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              目标日期（默认为今天）
            </label>
            <div className="flex space-x-2">
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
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
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-medium text-gray-700 mb-2">快速选择出生日期</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {presetBirthDates.map((preset) => (
              <button
                key={preset.date}
                onClick={() => setBirthDate(preset.date)}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  birthDate === preset.date
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={calculateAge}
            disabled={!birthDate}
            className="flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Calculator className="w-5 h-5" />
            <span>计算年龄</span>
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
        <div className="space-y-6">
          {/* Age Display */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-4">年龄</h2>
              <div className="text-4xl md:text-6xl font-bold mb-2">
                {result.years}岁
              </div>
              <div className="text-xl opacity-90">
                {result.months}个月 {result.days}天
              </div>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Time Statistics */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">时间统计</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">总天数：</span>
                  <span className="font-semibold">{result.totalDays}天</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">总周数：</span>
                  <span className="font-semibold">{result.totalWeeks}周</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">总月数：</span>
                  <span className="font-semibold">{result.years * 12 + result.months}个月</span>
                </div>
              </div>
            </div>

            {/* Astrological Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">星座信息</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">星座：</span>
                  <span className="font-semibold">{result.zodiac}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">生肖：</span>
                  <span className="font-semibold">{getChineseZodiac(new Date(birthDate).getFullYear())}年</span>
                </div>
              </div>
            </div>
          </div>

          {/* Next Birthday */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">下一个生日</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="text-gray-600">日期：</span>
                <span className="font-semibold">{formatDate(result.nextBirthday!)}</span>
              </div>
              <div>
                <span className="text-gray-600">还有：</span>
                <span className="font-semibold text-green-600">{result.daysUntilNextBirthday}天</span>
              </div>
            </div>
            
            {result.daysUntilNextBirthday === 0 && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Gift className="w-5 h-5 text-green-500" />
                  <span className="text-green-800 font-semibold">🎉 今天是你的生日！生日快乐！</span>
                </div>
              </div>
            )}
          </div>

          {/* Age Milestones */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">年龄里程碑</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { age: 18, label: '成年' },
                { age: 22, label: '大学毕业' },
                { age: 30, label: '而立之年' },
                { age: 40, label: '不惑之年' },
                { age: 50, label: '知天命' },
                { age: 60, label: '花甲之年' },
                { age: 70, label: '古稀之年' },
                { age: 80, label: '耄耋之年' },
              ].map((milestone) => {
                const isReached = result.years >= milestone.age;
                const yearsAgo = result.years - milestone.age;
                
                return (
                  <div
                    key={milestone.age}
                    className={`p-3 rounded-lg text-center ${
                      isReached
                        ? 'bg-green-50 text-green-800'
                        : 'bg-gray-50 text-gray-600'
                    }`}
                  >
                    <div className="text-lg font-bold">{milestone.age}岁</div>
                    <div className="text-sm">{milestone.label}</div>
                    {isReached && (
                      <div className="text-xs mt-1">
                        {yearsAgo === 0 ? '今年' : `${yearsAgo}年前`}
                      </div>
                    )}
                    {!isReached && (
                      <div className="text-xs mt-1">
                        {milestone.age - result.years}年后
                      </div>
                    )}
                  </div>
                );
              })}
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

export default AgeCalculatorPage;