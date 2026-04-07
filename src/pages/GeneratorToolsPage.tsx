import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Barcode, Lock, Fingerprint, Hash, Palette, AlignLeft, Database, Key, Zap } from 'lucide-react';

const GeneratorToolsPage = () => {
  const tools = [
    {
      name: '二维码生成器',
      description: '生成自定义样式的二维码',
      path: '/tools/qrcode',
      icon: <QrCode className="w-6 h-6" />,
      color: 'bg-green-500'
    },
    {
      name: '条码生成器',
      description: '生成各种格式的一维条码',
      path: '/tools/barcode',
      icon: <Barcode className="w-6 h-6" />,
      color: 'bg-blue-500'
    },
    {
      name: 'UUID生成器',
      description: '批量生成唯一标识符（UUID/GUID）',
      path: '/tools/uuid-generator',
      icon: <Fingerprint className="w-6 h-6" />,
      color: 'bg-purple-500'
    },
    {
      name: '随机密码生成器',
      description: '生成安全的随机密码',
      path: '/tools/password-generator',
      icon: <Lock className="w-6 h-6" />,
      color: 'bg-red-500'
    },
    {
      name: '随机数生成器',
      description: '生成指定范围内的随机数字',
      path: '/tools/random-number-generator',
      icon: <Hash className="w-6 h-6" />,
      color: 'bg-orange-500'
    },
    {
      name: '随机颜色生成器',
      description: '生成随机的HEX和RGB颜色值',
      path: '/tools/random-color-generator',
      icon: <Palette className="w-6 h-6" />,
      color: 'bg-pink-500'
    },
    {
      name: 'Lorem Ipsum生成器',
      description: '生成用于排版测试的占位文本',
      path: '/tools/lorem-ipsum-generator',
      icon: <AlignLeft className="w-6 h-6" />,
      color: 'bg-indigo-500'
    },
    {
      name: '假数据生成器',
      description: '生成用于测试的随机数据（JSON/CSV/SQL）',
      path: '/tools/fake-data-generator',
      icon: <Database className="w-6 h-6" />,
      color: 'bg-teal-500'
    },
    {
      name: '哈希生成器',
      description: '计算字符串的各种哈希值（MD5, SHA等）',
      path: '/tools/hash-generator',
      icon: <Hash className="w-6 h-6" />,
      color: 'bg-cyan-500'
    },
    {
      name: 'Token生成器',
      description: '生成安全的随机字符串或API密钥',
      path: '/tools/token-generator',
      icon: <Key className="w-6 h-6" />,
      color: 'bg-yellow-500'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <Zap className="w-10 h-10 text-green-500" />
          <h1 className="text-4xl font-bold text-gray-800">生成工具</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          提供各种生成相关的实用工具，包括二维码、UUID、密码、随机数等功能
        </p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, index) => (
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

export default GeneratorToolsPage;