import React from 'react';
import { Languages, Type, TypeIcon, Hash, ArrowDownAZ, Braces, Link, FileCode2, Eraser, Edit3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TextToolsPage: React.FC = () => {
  const navigate = useNavigate();

  const tools = [
    { name: '简体转拼音', icon: <Languages className="w-6 h-6" />, path: '/tools/pinyin-converter', description: '将中文字符转换为拼音（支持多音字）' },
    { name: '繁体转简体', icon: <Type className="w-6 h-6" />, path: '/tools/traditional-simplified-converter', description: '在简体中文和繁体中文之间相互转换' },
    { name: '大小写转换', icon: <TypeIcon className="w-6 h-6" />, path: '/tools/case-converter', description: '一键转换英文字母的大写、小写、首字母大写等' },
    { name: '字数统计', icon: <Hash className="w-6 h-6" />, path: '/tools/word-counter', description: '精确统计中文字数、英文单词数及标点符号' },
    { name: '文本排序', icon: <ArrowDownAZ className="w-6 h-6" />, path: '/tools/text-sorter', description: '按字母顺序或长度对文本行进行排序' },
    { name: 'JSON格式化', icon: <Braces className="w-6 h-6" />, path: '/tools/json-formatter', description: '格式化和美化JSON代码，支持语法高亮' },
    { name: 'URL编码/解码', icon: <Link className="w-6 h-6" />, path: '/tools/url-encoder-decoder', description: '对URL进行安全的编码或解码处理' },
    { name: 'Base64编码/解码', icon: <FileCode2 className="w-6 h-6" />, path: '/tools/base64', description: '将文本或数据转换为Base64编码字符串' },
    { name: '文本清洗', icon: <Eraser className="w-6 h-6" />, path: '/tools/text-cleaner', description: '去除多余空格、空行或特定字符' },
    { name: 'Markdown预览', icon: <Edit3 className="w-6 h-6" />, path: '/tools/markdown-previewer', description: '实时编写和预览Markdown文档' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-zinc-900 mb-4">文本工具</h1>
        <p className="text-lg text-zinc-600">强大而全面的文本处理工具集合，助您高效处理各类文本数据</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <div
            key={tool.name}
            onClick={() => navigate(tool.path)}
            className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 hover:shadow-md hover:border-indigo-300 cursor-pointer transition-all group"
          >
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

export default TextToolsPage;
