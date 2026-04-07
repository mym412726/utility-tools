import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe, ArrowLeftRight, Hash, Timer, StopCircle, Calculator, Calendar, User, Minus } from 'lucide-react';

const TimeToolsPage = () => {
  const timeTools = [
    {
      name: '世界时间',
      description: '实时显示全球主要城市时间',
      path: '/tools/world-clock',
      icon: <Globe className="w-6 h-6" />,
      color: 'bg-blue-500'
    },
    {
      name: '时区转换',
      description: '不同时区之间的时间转换',
      path: '/tools/timezone-converter',
      icon: <ArrowLeftRight className="w-6 h-6" />,
      color: 'bg-green-500'
    },
    {
      name: '时间戳转换',
      description: 'Unix时间戳与日期时间互转',
      path: '/tools/timestamp-converter',
      icon: <Hash className="w-6 h-6" />,
      color: 'bg-purple-500'
    },
    {
      name: '倒计时工具',
      description: '设置倒计时，支持自定义时间',
      path: '/tools/countdown-timer',
      icon: <Timer className="w-6 h-6" />,
      color: 'bg-orange-500'
    },
    {
      name: '秒表',
      description: '精确计时，支持计次功能',
      path: '/tools/stopwatch',
      icon: <StopCircle className="w-6 h-6" />,
      color: 'bg-red-500'
    },
    {
      name: '日期计算器',
      description: '日期加减计算，计算日期间隔',
      path: '/tools/date-calculator',
      icon: <Calculator className="w-6 h-6" />,
      color: 'bg-indigo-500'
    },
    {
      name: '工作日计算器',
      description: '计算两个日期之间的工作日',
      path: '/tools/working-day-calculator',
      icon: <Calendar className="w-6 h-6" />,
      color: 'bg-teal-500'
    },
    {
      name: '年龄计算器',
      description: '计算精确年龄，包括生肖星座',
      path: '/tools/age-calculator',
      icon: <User className="w-6 h-6" />,
      color: 'bg-pink-500'
    },
    {
      name: '时间差计算',
      description: '计算两个时间点之间的差值',
      path: '/tools/time-difference-calculator',
      icon: <Minus className="w-6 h-6" />,
      color: 'bg-cyan-500'
    },
    {
      name: '当前时间显示',
      description: '显示当前时间，支持多时区',
      path: '/tools/current-time-display',
      icon: <Clock className="w-6 h-6" />,
      color: 'bg-yellow-500'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <Clock className="w-10 h-10 text-blue-500" />
          <h1 className="text-4xl font-bold text-gray-800">时间工具</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          提供各种时间相关的实用工具，包括世界时间、时区转换、倒计时、秒表等功能
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timeTools.map((tool, index) => (
          <Link
            key={index}
            to={tool.path}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 group"
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className={`w-12 h-12 ${tool.color} rounded-lg flex items-center justify-center text-white`}>
                {tool.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-gray-600 text-sm">{tool.description}</p>
              </div>
              <div className="text-gray-400 group-hover:text-blue-500 transition-colors">
                →
              </div>
            </div>
          </Link>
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

export default TimeToolsPage;