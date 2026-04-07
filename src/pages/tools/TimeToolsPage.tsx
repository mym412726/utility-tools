import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe, ArrowRightLeft, Clock3, Timer, Calendar, Briefcase, User, Minus, MapPin } from 'lucide-react';

const TimeToolsPage = () => {
  const timeTools = [
    {
      name: '世界时间',
      path: '/tools/world-clock',
      icon: <Globe className="w-6 h-6" />,
      description: '实时显示全球主要城市时间',
      color: 'text-blue-500'
    },
    {
      name: '时区转换',
      path: '/tools/timezone-converter',
      icon: <ArrowRightLeft className="w-6 h-6" />,
      description: '在不同时区之间转换时间',
      color: 'text-green-500'
    },
    {
      name: '时间戳转换',
      path: '/tools/timestamp-converter',
      icon: <Clock3 className="w-6 h-6" />,
      description: 'Unix时间戳与日期互转',
      color: 'text-purple-500'
    },
    {
      name: '倒计时工具',
      path: '/tools/countdown-timer',
      icon: <Timer className="w-6 h-6" />,
      description: '设置倒计时提醒',
      color: 'text-red-500'
    },
    {
      name: '秒表',
      path: '/tools/stopwatch',
      icon: <Clock className="w-6 h-6" />,
      description: '精确计时工具',
      color: 'text-orange-500'
    },
    {
      name: '日期计算器',
      path: '/tools/date-calculator',
      icon: <Calendar className="w-6 h-6" />,
      description: '日期加减计算',
      color: 'text-indigo-500'
    },
    {
      name: '工作日计算器',
      path: '/tools/working-day-calculator',
      icon: <Briefcase className="w-6 h-6" />,
      description: '计算工作日天数',
      color: 'text-teal-500'
    },
    {
      name: '年龄计算器',
      path: '/tools/age-calculator',
      icon: <User className="w-6 h-6" />,
      description: '计算精确年龄',
      color: 'text-pink-500'
    },
    {
      name: '时间差计算',
      path: '/tools/time-difference-calculator',
      icon: <Minus className="w-6 h-6" />,
      description: '计算两个时间的差值',
      color: 'text-cyan-500'
    },
    {
      name: '当前时间显示',
      path: '/tools/current-time-display',
      icon: <MapPin className="w-6 h-6" />,
      description: '显示全球各城市当前时间',
      color: 'text-emerald-500'
    },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Clock className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">时间工具</h1>
          <p className="text-gray-600">各种实用的时间计算和转换工具</p>
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {timeTools.map((tool, index) => (
          <Link
            key={index}
            to={tool.path}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-6 group"
          >
            <div className="flex items-start space-x-4">
              <div className={`${tool.color} group-hover:scale-110 transition-transform`}>
                {tool.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors mb-2">
                  {tool.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {tool.description}
                </p>
                <div className="flex items-center text-blue-500 text-sm group-hover:text-blue-600 transition-colors">
                  <span>开始使用</span>
                  <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Features Summary */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">时间工具特点</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-gray-700">实时更新，精确到秒</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">支持全球主要时区</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-gray-700">界面简洁，操作便捷</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-gray-700">无需网络，本地计算</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-gray-700">响应式设计，多设备适配</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
              <span className="text-gray-700">完全免费，无广告</span>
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

export default TimeToolsPage;