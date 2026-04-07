import React, { useState } from 'react';
import { Activity, RefreshCw } from 'lucide-react';

const BMICalculatorPage: React.FC = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const h = parseFloat(height) / 100; // cm to m
    const w = parseFloat(weight);
    
    if (h > 0 && w > 0) {
      const calculatedBmi = w / (h * h);
      setBmi(parseFloat(calculatedBmi.toFixed(1)));
    }
  };

  const getStatus = (bmiValue: number) => {
    if (bmiValue < 18.5) return { label: '偏瘦', color: 'text-blue-500', bg: 'bg-blue-50 border-blue-200' };
    if (bmiValue < 24) return { label: '正常', color: 'text-green-500', bg: 'bg-green-50 border-green-200' };
    if (bmiValue < 28) return { label: '超重', color: 'text-yellow-500', bg: 'bg-yellow-50 border-yellow-200' };
    return { label: '肥胖', color: 'text-red-500', bg: 'bg-red-50 border-red-200' };
  };

  const reset = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Activity className="w-8 h-8 text-blue-600" />
          BMI 计算器
        </h1>
        <p className="text-gray-600">
          计算您的身体质量指数 (BMI)，了解您的体重是否在健康范围内。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">身高 (厘米 cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="例如: 175"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">体重 (公斤 kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="例如: 65"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              onClick={calculateBMI}
              disabled={!height || !weight}
              className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 font-medium"
            >
              计算 BMI
            </button>
            <button
              onClick={reset}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>

          {bmi !== null && (
            <div className={`mt-8 p-6 rounded-xl border text-center ${getStatus(bmi).bg}`}>
              <h3 className="text-gray-600 mb-2">您的 BMI 指数</h3>
              <div className="text-5xl font-black text-gray-800 mb-4">{bmi}</div>
              <div className={`text-xl font-bold ${getStatus(bmi).color}`}>
                {getStatus(bmi).label}
              </div>
              
              <div className="mt-8 relative pt-6 hidden md:block">
                <div className="flex w-full h-4 rounded-full overflow-hidden">
                  <div className="bg-blue-400 w-[24%]" title="偏瘦 (<18.5)"></div>
                  <div className="bg-green-400 w-[30%]" title="正常 (18.5-23.9)"></div>
                  <div className="bg-yellow-400 w-[22%]" title="超重 (24-27.9)"></div>
                  <div className="bg-red-400 w-[24%]" title="肥胖 (>=28)"></div>
                </div>
                
                {/* Marker */}
                <div 
                  className="absolute top-2 -ml-2 text-gray-800 flex flex-col items-center transition-all duration-500"
                  style={{ 
                    left: `${Math.min(Math.max((bmi / 40) * 100, 0), 100)}%` 
                  }}
                >
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-gray-800"></div>
                </div>
                
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span className="w-[24%] text-center">偏瘦</span>
                  <span className="w-[30%] text-center">正常</span>
                  <span className="w-[22%] text-center">超重</span>
                  <span className="w-[24%] text-center">肥胖</span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-8 text-sm text-gray-500 bg-gray-50 p-4 rounded-lg">
          <p className="font-medium text-gray-700 mb-2">中国参考标准：</p>
          <ul className="space-y-1 list-disc pl-5">
            <li>偏瘦：&lt; 18.5</li>
            <li>正常：18.5 - 23.9</li>
            <li>超重：24.0 - 27.9</li>
            <li>肥胖：&ge; 28.0</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BMICalculatorPage;
