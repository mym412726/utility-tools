import React from 'react';
import { Image, FileImage, Minimize, Crop, Maximize, FileCode, ImageIcon, Droplet, RotateCw, FlipHorizontal, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ImageToolsPage: React.FC = () => {
  const navigate = useNavigate();

  const tools = [
    { name: '图片格式转换', icon: <FileImage className="w-6 h-6" />, path: '/tools/image-converter', description: '将图片在各种格式间相互转换' },
    { name: '图片压缩', icon: <Minimize className="w-6 h-6" />, path: '/tools/image-compressor', description: '在保持质量的同时减小图片文件大小' },
    { name: '图片裁剪', icon: <Crop className="w-6 h-6" />, path: '/tools/image-cropper', description: '自定义比例或自由裁剪图片' },
    { name: '图片尺寸调整', icon: <Maximize className="w-6 h-6" />, path: '/tools/image-resizer', description: '调整图片的宽度和高度' },
    { name: '图片转Base64', icon: <FileCode className="w-6 h-6" />, path: '/tools/image-to-base64', description: '将图片文件转换为Base64编码字符串' },
    { name: 'Base64转图片', icon: <ImageIcon className="w-6 h-6" />, path: '/tools/base64-to-image', description: '将Base64编码字符串还原为图片文件' },
    { name: '图片加水印', icon: <Droplet className="w-6 h-6" />, path: '/tools/image-watermark', description: '为图片添加自定义文字水印' },
    { name: '图片旋转', icon: <RotateCw className="w-6 h-6" />, path: '/tools/image-rotator', description: '按指定角度旋转图片' },
    { name: '图片翻转', icon: <FlipHorizontal className="w-6 h-6" />, path: '/tools/image-flipper', description: '水平或垂直翻转图片' },
    { name: '图片转PDF', icon: <FileText className="w-6 h-6" />, path: '/tools/image-to-pdf', description: '将多张图片合并为一个PDF文件' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-zinc-900 mb-4">图片工具</h1>
        <p className="text-lg text-zinc-600">专业的在线图片处理工具集合，满足您的各种图片处理需求</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <div
            key={tool.name}
            onClick={() => navigate(tool.path)}
            className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 hover:shadow-md hover:border-blue-300 cursor-pointer transition-all group"
          >
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              {tool.icon}
            </div>
            <h3 className="text-xl font-semibold text-zinc-900 mb-2">{tool.name}</h3>
            <p className="text-zinc-500">{tool.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageToolsPage;
