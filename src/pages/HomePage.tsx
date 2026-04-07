import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, QrCode, Barcode, Image, FileImage, Type, FileJson, Lock, Palette, Globe, Zap } from 'lucide-react';

const HomePage = () => {
  const toolCategories = [
    {
      title: '时间工具',
      description: '世界时间、时区转换、倒计时等',
      icon: <Clock className="w-8 h-8 text-blue-500" />,
      tools: [
        { name: '查看所有时间工具', path: '/tools/time-tools', icon: <Globe className="w-5 h-5" /> },
      ]
    },
    {
      title: '生成工具',
      description: '二维码、密码生成、假数据等',
      icon: <Zap className="w-8 h-8 text-green-500" />,
      tools: [
        { name: '查看所有生成工具', path: '/tools/generator-tools', icon: <Zap className="w-5 h-5" /> },
      ]
    },
    {
      title: '网络工具',
      description: 'IP查询、DNS查询、Ping工具等',
      icon: <Globe className="w-8 h-8 text-indigo-500" />,
      tools: [
        { name: '查看所有网络工具', path: '/tools/network-tools', icon: <Globe className="w-5 h-5" /> },
      ]
    },
    {
      title: '图片工具',
      description: '格式转换、压缩、裁剪、水印等',
      icon: <Image className="w-8 h-8 text-purple-500" />,
      tools: [
        { name: '查看所有图片工具', path: '/image-tools', icon: <Image className="w-5 h-5" /> },
      ]
    },
    {
      title: '文本工具',
      description: '拼音、大小写、字数统计、Markdown等',
      icon: <Type className="w-8 h-8 text-orange-500" />,
      tools: [
        { name: '查看所有文本工具', path: '/text-tools', icon: <Type className="w-5 h-5" /> },
      ]
    },
    {
      title: '实用工具',
      description: '计算器、记事本、待办事项、抽签等',
      icon: <Lock className="w-8 h-8 text-teal-500" />,
      tools: [
        { name: '查看所有实用工具', path: '/utility-tools', icon: <Lock className="w-5 h-5" /> },
      ]
    },
    {
      title: '转换工具',
      description: '单位、汇率、文件格式等互转',
      icon: <Palette className="w-8 h-8 text-red-500" />,
      tools: [
        { name: '查看所有转换工具', path: '/conversion-tools', icon: <Palette className="w-5 h-5" /> },
      ]
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          免费在线实用工具
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          一个免费、无需登录的在线工具集合，提供时间、转换、生成、文本处理等常用工具
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">✓ 免费使用</span>
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">✓ 无需登录</span>
          <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">✓ 隐私保护</span>
          <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full">✓ 响应式设计</span>
        </div>
      </section>

      {/* Tool Categories */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center text-gray-800">工具分类</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toolCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6">
              <div className="flex items-center space-x-4 mb-4">
                {category.icon}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
                  <p className="text-gray-600 text-sm">{category.description}</p>
                </div>
              </div>
              <div className="space-y-2">
                {category.tools.map((tool, toolIndex) => (
                  <Link
                    key={toolIndex}
                    to={tool.path}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                  >
                    <div className="text-gray-500 group-hover:text-blue-500 transition-colors">
                      {tool.icon}
                    </div>
                    <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                      {tool.name}
                    </span>
                    <div className="ml-auto text-gray-400 group-hover:text-blue-500 transition-colors">
                      →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">为什么选择我们？</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Zap className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">极速体验</h3>
            <p className="text-gray-600">所有工具都在浏览器端运行，无需等待服务器响应</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">隐私保护</h3>
            <p className="text-gray-600">您的数据完全在本地处理，不会上传到任何服务器</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <Globe className="w-8 h-8 text-purple-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">随时随地</h3>
            <p className="text-gray-600">支持PWA，可以离线使用，在任何设备上都能访问</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;