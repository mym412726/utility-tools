import React from 'react';
import { Book, CheckSquare, Calculator, Activity, Landmark, ShieldCheck, Shuffle, Users, Calendar, PenTool } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UtilityToolsPage: React.FC = () => {
  const navigate = useNavigate();

  const tools = [
    { name: '在线记事本', icon: <Book className="w-6 h-6" />, path: '/tools/online-notepad', description: '浏览器本地存储的简单记事本' },
    { name: '待办事项', icon: <CheckSquare className="w-6 h-6" />, path: '/tools/todo-list', description: '管理您的日常任务和待办清单' },
    { name: '计算器', icon: <Calculator className="w-6 h-6" />, path: '/tools/calculator', description: '基础及科学计算功能' },
    { name: 'BMI计算器', icon: <Activity className="w-6 h-6" />, path: '/tools/bmi-calculator', description: '计算身体质量指数并评估健康状况' },
    { name: '贷款计算器', icon: <Landmark className="w-6 h-6" />, path: '/tools/loan-calculator', description: '计算房贷、车贷等分期还款明细' },
    { name: '密码强度检测', icon: <ShieldCheck className="w-6 h-6" />, path: '/tools/password-strength-checker', description: '评估您的密码安全等级及破解时间' },
    { name: '随机决策工具', icon: <Shuffle className="w-6 h-6" />, path: '/tools/random-decision-tool', description: '帮助您在多个选项中随机做出决定' },
    { name: '抽签工具', icon: <Users className="w-6 h-6" />, path: '/tools/draw-lots-tool', description: '从名单中随机抽取指定数量的人员' },
    { name: '每日时间卡片', icon: <Calendar className="w-6 h-6" />, path: '/tools/daily-time-card', description: '按小时记录和规划您的一天' },
    { name: '快速笔记', icon: <PenTool className="w-6 h-6" />, path: '/tools/quick-notes', description: '多条目、支持搜索的快捷便签管理器' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-zinc-900 mb-4">实用工具</h1>
        <p className="text-lg text-zinc-600">日常工作和生活中经常用到的小工具集合，方便快捷</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <div
            key={tool.name}
            onClick={() => navigate(tool.path)}
            className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 hover:shadow-md hover:border-emerald-300 cursor-pointer transition-all group"
          >
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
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

export default UtilityToolsPage;
