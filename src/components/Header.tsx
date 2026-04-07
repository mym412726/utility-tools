import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Barcode, ChevronDown, Menu, X, Box } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const otherTools = [
    { name: '时间工具', path: '/tools/time-tools' },
    { name: '网络工具', path: '/tools/network-tools' },
    { name: '图片处理', path: '/image-tools' },
    { name: '文本工具', path: '/text-tools' },
    { name: '实用工具', path: '/utility-tools' },
    { name: '转换工具', path: '/conversion-tools' },
    { name: '其他生成器', path: '/tools/generator-tools' },
  ];

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
            <QrCode className="w-8 h-8 text-blue-600" />
            <span>全能生码台</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 font-medium hover:text-blue-600 transition-colors">
              首页
            </Link>
            <Link to="/tools/qrcode" className="flex items-center space-x-1 text-gray-700 font-medium hover:text-blue-600 transition-colors">
              <QrCode className="w-4 h-4" />
              <span>二维码生成</span>
            </Link>
            <Link to="/tools/barcode" className="flex items-center space-x-1 text-gray-700 font-medium hover:text-blue-600 transition-colors">
              <Barcode className="w-4 h-4" />
              <span>条形码生成</span>
            </Link>

            {/* Dropdown for Other Tools */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 font-medium transition-colors py-2">
                <Box className="w-4 h-4" />
                <span>其他工具</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-0 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  {otherTools.map((tool, idx) => (
                    <Link
                      key={idx}
                      to={tool.path}
                      className="block px-4 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      {tool.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4 space-y-4">
            <Link to="/" className="block text-gray-700 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              首页
            </Link>
            <Link to="/tools/qrcode" className="flex items-center space-x-2 text-gray-700 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              <QrCode className="w-5 h-5 text-blue-500" />
              <span>二维码生成</span>
            </Link>
            <Link to="/tools/barcode" className="flex items-center space-x-2 text-gray-700 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
              <Barcode className="w-5 h-5 text-emerald-500" />
              <span>条形码生成</span>
            </Link>
            
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">其他附加工具</p>
              <div className="grid grid-cols-2 gap-3">
                {otherTools.map((tool, idx) => (
                  <Link
                    key={idx}
                    to={tool.path}
                    className="text-sm text-gray-600 hover:text-blue-600"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
