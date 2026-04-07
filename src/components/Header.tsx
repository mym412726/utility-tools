import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, QrCode, Image, FileImage, Type, FileJson, Lock, Palette } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
            Utility Tools Hub
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              首页
            </Link>
            <Link to="/tools/time-tools" className="text-gray-600 hover:text-blue-600 transition-colors">
              时间工具
            </Link>
            <Link to="/tools/generator-tools" className="text-gray-600 hover:text-blue-600 transition-colors">
              生成工具
            </Link>
            <Link to="/tools/network-tools" className="text-gray-600 hover:text-blue-600 transition-colors">
              网络工具
            </Link>
            <Link to="/image-tools" className="text-gray-600 hover:text-blue-600 transition-colors">
              图片工具
            </Link>
            <Link to="/text-tools" className="text-gray-600 hover:text-blue-600 transition-colors">
              文本工具
            </Link>
            <Link to="/utility-tools" className="text-gray-600 hover:text-blue-600 transition-colors">
              实用工具
            </Link>
            <Link to="/conversion-tools" className="text-gray-600 hover:text-blue-600 transition-colors">
              转换工具
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
