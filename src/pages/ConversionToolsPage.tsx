import React from 'react';
import { ArrowRightLeft, Thermometer, DollarSign, HardDrive, Palette, FileJson, Table, Code, FileText, FileCode2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ConversionToolsPage: React.FC = () => {
  const navigate = useNavigate();

  const tools = [
    { name: '单位转换', icon: <ArrowRightLeft className="w-6 h-6" />, path: '/tools/unit-converter', description: '长度、面积、重量、体积等常用单位转换' },
    { name: '温度转换', icon: <Thermometer className="w-6 h-6" />, path: '/tools/temperature-converter', description: '摄氏度、华氏度、开尔文温度互转' },
    { name: '货币转换', icon: <DollarSign className="w-6 h-6" />, path: '/tools/currency-converter', description: '实时查询和转换全球主要货币汇率' },
    { name: '文件大小转换', icon: <HardDrive className="w-6 h-6" />, path: '/tools/file-size-converter', description: '在B, KB, MB, GB, TB之间换算文件大小' },
    { name: '颜色转换', icon: <Palette className="w-6 h-6" />, path: '/tools/color-converter', description: 'HEX, RGB, HSL, HSV等颜色代码转换' },
    { name: 'JSON转CSV', icon: <Table className="w-6 h-6" />, path: '/tools/json-to-csv', description: '将JSON数据转换为逗号分隔的CSV文件' },
    { name: 'CSV转JSON', icon: <FileJson className="w-6 h-6" />, path: '/tools/csv-to-json', description: '将CSV表格数据解析并转换为JSON格式' },
    { name: 'XML转JSON', icon: <Code className="w-6 h-6" />, path: '/tools/xml-to-json', description: '将XML代码结构转换为JSON对象' },
    { name: 'Markdown转HTML', icon: <FileCode2 className="w-6 h-6" />, path: '/tools/markdown-to-html', description: '将Markdown文本渲染为HTML代码' },
    { name: 'HTML转Markdown', icon: <FileText className="w-6 h-6" />, path: '/tools/html-to-markdown', description: '将HTML代码提取并转换为Markdown语法' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-zinc-900 mb-4">转换工具</h1>
        <p className="text-lg text-zinc-600">提供多种数据格式和生活单位的在线转换服务</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <div
            key={tool.name}
            onClick={() => navigate(tool.path)}
            className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 hover:shadow-md hover:border-orange-300 cursor-pointer transition-all group"
          >
            <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

export default ConversionToolsPage;
