import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  MapPin, 
  Database, 
  Search, 
  Smartphone, 
  FileCode, 
  Activity, 
  Camera, 
  Tags, 
  Zap, 
  Link2 
} from 'lucide-react';

const networkTools = [
  {
    id: 'ip-lookup',
    name: 'IP 查询',
    description: '查询 IP 地址的地理位置、ISP 等详细信息',
    icon: MapPin,
    color: 'bg-blue-100 text-blue-600',
    path: '/tools/ip-lookup'
  },
  {
    id: 'dns-lookup',
    name: 'DNS 查询',
    description: '查询域名的各类 DNS 记录 (A, MX, TXT 等)',
    icon: Database,
    color: 'bg-indigo-100 text-indigo-600',
    path: '/tools/dns-lookup'
  },
  {
    id: 'whois',
    name: 'Whois 查询',
    description: '查询域名的注册信息、到期时间等',
    icon: Search,
    color: 'bg-purple-100 text-purple-600',
    path: '/tools/whois'
  },
  {
    id: 'user-agent',
    name: 'User Agent 解析',
    description: '解析浏览器 User Agent 字符串，获取设备和浏览器信息',
    icon: Smartphone,
    color: 'bg-pink-100 text-pink-600',
    path: '/tools/user-agent'
  },
  {
    id: 'http-headers',
    name: 'HTTP 头查看',
    description: '查看网页返回的完整 HTTP 响应头信息',
    icon: FileCode,
    color: 'bg-rose-100 text-rose-600',
    path: '/tools/http-headers'
  },
  {
    id: 'ping',
    name: 'Ping 工具',
    description: '测试网站连通性和响应延迟',
    icon: Activity,
    color: 'bg-red-100 text-red-600',
    path: '/tools/ping'
  },
  {
    id: 'screenshot',
    name: '网站截图',
    description: '一键生成网页的高清截图',
    icon: Camera,
    color: 'bg-orange-100 text-orange-600',
    path: '/tools/screenshot'
  },
  {
    id: 'meta-tags',
    name: 'Meta 标签检测',
    description: '检测和分析网页的 SEO 和社交媒体 Meta 标签',
    icon: Tags,
    color: 'bg-yellow-100 text-yellow-600',
    path: '/tools/meta-tags'
  },
  {
    id: 'page-speed',
    name: '页面测速（简版）',
    description: '测试网页加载速度，分析 TTFB 和下载时间',
    icon: Zap,
    color: 'bg-green-100 text-green-600',
    path: '/tools/page-speed'
  },
  {
    id: 'url-analyzer',
    name: 'URL 分析',
    description: '解析和提取 URL 中的各个组成部分及查询参数',
    icon: Link2,
    color: 'bg-teal-100 text-teal-600',
    path: '/tools/url-analyzer'
  }
];

const NetworkToolsPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
          <Globe className="w-10 h-10 text-blue-600" />
          网络工具
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          实用的网络测试和分析工具集合，帮助您排查网络问题、分析网站和解析数据。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {networkTools.map((tool) => (
          <Link
            key={tool.id}
            to={tool.path}
            className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-xl ${tool.color} group-hover:scale-110 transition-transform duration-200`}>
                <tool.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NetworkToolsPage;
