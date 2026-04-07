import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Smartphone, Settings } from 'lucide-react';
import { UAParser } from 'ua-parser-js';

const UserAgentParserPage = () => {
  const [uaString, setUaString] = useState('');
  const [parsedData, setParsedData] = useState<UAParser.IResult | null>(null);

  useEffect(() => {
    // Set current user agent on load
    setUaString(window.navigator.userAgent);
    parseUA(window.navigator.userAgent);
  }, []);

  const parseUA = (ua: string) => {
    const parser = new UAParser(ua);
    setParsedData(parser.getResult());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setUaString(value);
    parseUA(value);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Monitor className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">User Agent 解析</h1>
          <p className="text-gray-600">解析浏览器User Agent字符串，提取设备、系统、浏览器信息</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            User Agent 字符串
          </label>
          <textarea
            value={uaString}
            onChange={handleInputChange}
            placeholder="输入 User Agent 字符串..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none h-24"
          />
        </div>

        {parsedData && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-4 space-y-3 border border-gray-200">
              <div className="flex items-center space-x-2 text-blue-600 mb-2 border-b pb-2">
                <Monitor className="w-5 h-5" />
                <h3 className="font-semibold">浏览器 (Browser)</h3>
              </div>
              <div>
                <span className="text-gray-500 text-sm">名称: </span>
                <span className="text-gray-800 font-medium">{parsedData.browser.name || '未知'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">版本: </span>
                <span className="text-gray-800 font-medium">{parsedData.browser.version || '未知'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">内核: </span>
                <span className="text-gray-800 font-medium">{parsedData.engine.name || '未知'}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 space-y-3 border border-gray-200">
              <div className="flex items-center space-x-2 text-green-600 mb-2 border-b pb-2">
                <Settings className="w-5 h-5" />
                <h3 className="font-semibold">操作系统 (OS)</h3>
              </div>
              <div>
                <span className="text-gray-500 text-sm">名称: </span>
                <span className="text-gray-800 font-medium">{parsedData.os.name || '未知'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">版本: </span>
                <span className="text-gray-800 font-medium">{parsedData.os.version || '未知'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">架构: </span>
                <span className="text-gray-800 font-medium">{parsedData.cpu.architecture || '未知'}</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 space-y-3 border border-gray-200">
              <div className="flex items-center space-x-2 text-purple-600 mb-2 border-b pb-2">
                <Smartphone className="w-5 h-5" />
                <h3 className="font-semibold">设备 (Device)</h3>
              </div>
              <div>
                <span className="text-gray-500 text-sm">类型: </span>
                <span className="text-gray-800 font-medium">{parsedData.device.type || '桌面设备 (Desktop)'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">品牌: </span>
                <span className="text-gray-800 font-medium">{parsedData.device.vendor || '未知'}</span>
              </div>
              <div>
                <span className="text-gray-500 text-sm">型号: </span>
                <span className="text-gray-800 font-medium">{parsedData.device.model || '未知'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="text-center">
        <Link
          to="/tools/network-tools"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>返回网络工具</span>
        </Link>
      </div>
    </div>
  );
};

export default UserAgentParserPage;