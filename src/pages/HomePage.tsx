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
      <section className="text-center space-y-6 pt-8 pb-4">
        <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-2xl mb-4">
          <QrCode className="w-10 h-10 text-blue-600 mr-2" />
          <Barcode className="w-10 h-10 text-emerald-600" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
          专业的在线生码台
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          免费、极速、无广告。为您提供企业级标准的商品条形码与个性化二维码生成服务，所有数据均在浏览器本地安全处理。
        </p>
        <div className="flex flex-wrap justify-center gap-3 text-sm font-medium pt-4">
          <span className="bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full border border-emerald-100">✓ 永久免费</span>
          <span className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full border border-blue-100">✓ 支持几十种标准格式</span>
          <span className="bg-purple-50 text-purple-700 px-4 py-1.5 rounded-full border border-purple-100">✓ 超清图片导出</span>
          <span className="bg-orange-50 text-orange-700 px-4 py-1.5 rounded-full border border-orange-100">✓ 本地生成零延迟</span>
        </div>
      </section>

      {/* Featured Tools Section - QR Code and Barcode */}
      <section className="py-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* QR Code Card */}
          <Link to="/tools/qrcode" className="group block relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-800 p-10 text-white shadow-2xl hover:shadow-blue-900/50 hover:-translate-y-2 transition-all duration-500">
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <div className="p-6 bg-white/10 rounded-3xl backdrop-blur-md group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500 shadow-inner border border-white/20">
                <QrCode className="w-20 h-20 text-white" />
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight">二维码生成器</h2>
              <p className="text-blue-100 text-lg leading-relaxed max-w-sm">
                极速生成超清、可定制的专属二维码。支持网址、文本、名片、WIFI等多种格式，无缝导出。
              </p>
              <div className="pt-6">
                <span className="inline-flex items-center px-6 py-3 rounded-full bg-white text-blue-700 font-bold text-lg group-hover:bg-blue-50 transition-colors">
                  立即制作 <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </span>
              </div>
            </div>
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-black opacity-20 rounded-full blur-2xl"></div>
          </Link>

          {/* Barcode Card */}
          <Link to="/tools/barcode" className="group block relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-800 p-10 text-white shadow-2xl hover:shadow-emerald-900/50 hover:-translate-y-2 transition-all duration-500">
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              <div className="p-6 bg-white/10 rounded-3xl backdrop-blur-md group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500 shadow-inner border border-white/20">
                <Barcode className="w-20 h-20 text-white" />
              </div>
              <h2 className="text-4xl font-extrabold tracking-tight">条形码生成器</h2>
              <p className="text-emerald-100 text-lg leading-relaxed max-w-sm">
                涵盖 Code128, EAN, UPC 等几十种国际标准条码格式，电商仓储必备的超清出图神器。
              </p>
              <div className="pt-6">
                <span className="inline-flex items-center px-6 py-3 rounded-full bg-white text-emerald-700 font-bold text-lg group-hover:bg-emerald-50 transition-colors">
                  立即制作 <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                </span>
              </div>
            </div>
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-black opacity-20 rounded-full blur-2xl"></div>
          </Link>
        </div>
      </section>

      {/* Tool Categories (Secondary Features) */}
      <section className="space-y-6 pt-16 pb-8 border-t border-gray-200 mt-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-400 flex items-center justify-center gap-4">
            <span className="w-12 h-px bg-gray-200"></span>
            探索其他附加工具
            <span className="w-12 h-px bg-gray-200"></span>
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {toolCategories.map((category, index) => (
            <Link
              key={index}
              to={category.tools[0].path}
              className="flex items-center space-x-2 px-5 py-3 bg-white rounded-full border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <span className="text-gray-400">{category.icon}</span>
              <span className="font-medium">{category.title}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 md:p-12 my-12 max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-10">为什么选择全能生码台？</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto text-blue-500 shadow-sm border border-blue-100">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">极速零延迟</h3>
            <p className="text-gray-500 leading-relaxed">无需等待服务器排队或响应，核心生成算法直接在您的浏览器本地执行，秒速出图。</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto text-emerald-500 shadow-sm border border-emerald-100">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">隐私绝对安全</h3>
            <p className="text-gray-500 leading-relaxed">您输入的所有文本、网址和敏感数据都不会被上传至任何后端服务器，保证100%数据安全。</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto text-indigo-500 shadow-sm border border-indigo-100">
              <Image className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">专业级导出</h3>
            <p className="text-gray-500 leading-relaxed">生成完毕后，可自由调节容错率、颜色，并支持一键下载超高清分辨率的无损图片文件。</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;