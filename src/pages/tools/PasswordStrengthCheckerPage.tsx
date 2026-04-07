import React, { useState, useEffect } from 'react';
import { Shield, Eye, EyeOff, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import zxcvbn from 'zxcvbn';

const PasswordStrengthCheckerPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (password) {
      setResult(zxcvbn(password));
    } else {
      setResult(null);
    }
  }, [password]);

  const getStrengthColor = (score: number) => {
    switch (score) {
      case 0: return 'bg-red-500';
      case 1: return 'bg-orange-500';
      case 2: return 'bg-yellow-500';
      case 3: return 'bg-blue-500';
      case 4: return 'bg-green-500';
      default: return 'bg-gray-200';
    }
  };

  const getStrengthLabel = (score: number) => {
    switch (score) {
      case 0: return '非常弱';
      case 1: return '弱';
      case 2: return '一般';
      case 3: return '强';
      case 4: return '非常强';
      default: return '未知';
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Shield className="w-8 h-8 text-blue-600" />
          密码强度检测
        </h1>
        <p className="text-gray-600">
          安全地检测您的密码强度，提供改进建议。所有检测均在本地完成，绝不上传您的密码。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8 space-y-8">
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="输入要检测的密码..."
            className="w-full px-4 py-4 pr-12 border-2 border-gray-300 rounded-xl focus:ring-0 focus:border-blue-500 outline-none text-lg transition-colors"
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
          </button>
        </div>

        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-gray-700">强度评级</span>
                <span className={`font-bold ${
                  result.score < 2 ? 'text-red-500' : 
                  result.score < 3 ? 'text-yellow-600' : 
                  'text-green-500'
                }`}>
                  {getStrengthLabel(result.score)}
                </span>
              </div>
              <div className="flex gap-2 h-3">
                {[0, 1, 2, 3, 4].map((index) => (
                  <div 
                    key={index} 
                    className={`flex-1 rounded-full transition-colors duration-300 ${
                      index <= result.score ? getStrengthColor(result.score) : 'bg-gray-100'
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div className="text-sm text-gray-500 mb-1">预计破解时间 (离线慢速攻击)</div>
                <div className="font-mono font-medium text-gray-800">
                  {result.crack_times_display.offline_slow_hashing_1e4_per_second}
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                <div className="text-sm text-gray-500 mb-1">预计破解时间 (在线限速攻击)</div>
                <div className="font-mono font-medium text-gray-800">
                  {result.crack_times_display.online_throttling_100_per_hour}
                </div>
              </div>
            </div>

            {(result.feedback.warning || result.feedback.suggestions.length > 0) && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 space-y-3">
                {result.feedback.warning && (
                  <div className="flex items-start gap-2 text-yellow-800">
                    <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-600" />
                    <p className="font-medium">{result.feedback.warning}</p>
                  </div>
                )}
                {result.feedback.suggestions.length > 0 && (
                  <div className="flex items-start gap-2 text-gray-600">
                    <Info className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-500" />
                    <ul className="list-disc pl-4 space-y-1">
                      {result.feedback.suggestions.map((suggestion: string, i: number) => (
                        <li key={i}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {result.score >= 3 && (
              <div className="flex items-center gap-2 text-green-700 bg-green-50 p-4 rounded-xl border border-green-200">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <p className="font-medium">这是一个强密码！请妥善保管。</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PasswordStrengthCheckerPage;
