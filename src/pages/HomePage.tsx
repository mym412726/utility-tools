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

      {/* Featured Tools Section - QR Code and Barcode */}
      <section className="py-8 max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">热门生成工具</h2>
          <p className="text-gray-500 mt-2">一键生成高清二维码与标准商品条码</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* QR Code Card */}
          <Link to="/tools/qrcode" className="group block relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-8 text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                <QrCode className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-3xl font-bold">二维码生成器</h2>
              <p className="text-blue-100 text-lg">
                快速生成高清、可定制的二维码，支持网址、文本、名片等多种格式，本地处理极速安全。
              </p>
              <div className="pt-4 flex items-center text-white font-semibold">
                立即使用 <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-black opacity-10 rounded-full blur-2xl"></div>
          </Link>

          {/* Barcode Card */}
          <Link to="/tools/barcode" className="group block relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-8 text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
              <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                <Barcode className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-3xl font-bold">条形码生成器</h2>
              <p className="text-emerald-100 text-lg">
                支持 Code128, EAN, UPC 等几十种国际标准条码格式，一键导出超清图片，电商仓储必备。
              </p>
              <div className="pt-4 flex items-center text-white font-semibold">
                立即使用 <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </div>
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-32 h-32 bg-black opacity-10 rounded-full blur-2xl"></div>
          </Link>
        </div>
      </section>

      {/* Tool Categories (Secondary Features) */}
      <section className="space-y-8 pt-8 border-t border-gray-200">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">更多附加工具</h2>
          <p className="text-gray-500 mt-2">文本、图片、网络、时间等几十种实用小工具</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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