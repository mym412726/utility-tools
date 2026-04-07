import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Fingerprint, Copy, RefreshCw, Check } from 'lucide-react';
import { v1 as uuidv1, v4 as uuidv4 } from 'uuid';

const UUIDGeneratorPage = () => {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState<number>(5);
  const [version, setVersion] = useState<'v1' | 'v4'>('v4');
  const [uppercase, setUppercase] = useState<boolean>(false);
  const [hyphens, setHyphens] = useState<boolean>(true);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const generateUUIDs = () => {
    const newUuids: string[] = [];
    for (let i = 0; i < count; i++) {
      let id = version === 'v4' ? uuidv4() : uuidv1();
      
      if (!hyphens) {
        id = id.replace(/-/g, '');
      }
      
      if (uppercase) {
        id = id.toUpperCase();
      }
      
      newUuids.push(id);
    }
    setUuids(newUuids);
  };

  const copyToClipboard = async (text: string, index: number | null = null) => {
    try {
      await navigator.clipboard.writeText(text);
      if (index !== null) {
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
      } else {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 2000);
      }
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  // Generate on first load
  React.useEffect(() => {
    generateUUIDs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Fingerprint className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">UUID 生成器</h1>
          <p className="text-gray-600">批量生成唯一标识符（UUID/GUID）</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">生成设置</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  UUID 版本
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={version === 'v4'}
                      onChange={() => setVersion('v4')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">v4 (基于随机数)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      checked={version === 'v1'}
                      onChange={() => setVersion('v1')}
                      className="mr-2"
                    />
                    <span className="text-gray-700">v1 (基于时间戳)</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  生成数量: {count}
                </label>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  输出格式
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={uppercase}
                      onChange={(e) => setUppercase(e.target.checked)}
                      className="mr-2 rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">大写字母 (ABC-DEF)</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={hyphens}
                      onChange={(e) => setHyphens(e.target.checked)}
                      className="mr-2 rounded text-blue-500 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">包含连字符 (-)</span>
                  </label>
                </div>
              </div>

              <button
                onClick={generateUUIDs}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>重新生成</span>
              </button>
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">生成结果</h2>
              <button
                onClick={() => copyToClipboard(uuids.join('\n'))}
                className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm"
              >
                {copiedAll ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                <span>{copiedAll ? '已复制全部' : '复制全部'}</span>
              </button>
            </div>
            
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {uuids.map((uuid, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
                >
                  <span className="font-mono text-gray-700 break-all mr-4">{uuid}</span>
                  <button
                    onClick={() => copyToClipboard(uuid, index)}
                    className={`p-1.5 rounded transition-colors ${
                      copiedIndex === index ? 'text-green-500' : 'text-gray-400 hover:text-blue-500 hover:bg-blue-100 opacity-0 group-hover:opacity-100'
                    }`}
                    title="复制"
                  >
                    {copiedIndex === index ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="text-center">
        <Link
          to="/tools/generator-tools"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>返回生成工具</span>
        </Link>
      </div>
    </div>
  );
};

export default UUIDGeneratorPage;