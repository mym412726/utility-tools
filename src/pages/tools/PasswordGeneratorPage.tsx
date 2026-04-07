import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Copy, RefreshCw, Download, Shuffle, Eye, EyeOff, Check } from 'lucide-react';

const PasswordGeneratorPage = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(true);
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const generatePassword = useCallback(() => {
    let charset = '';
    
    if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    // 排除相似字符
    if (excludeSimilar) {
      charset = charset.replace(/[Il1O0]/g, '');
    }
    
    // 排除模糊字符
    if (excludeAmbiguous) {
      charset = charset.replace(/[{}[\]\\/"'~,;:.<>]/g, '');
    }
    
    if (charset === '') {
      alert('请至少选择一种字符类型');
      return;
    }
    
    let newPassword = '';
    const charsetLength = charset.length;
    
    // 确保包含每种选中的字符类型
    if (includeUppercase) {
      const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.replace(/[O]/g, '');
      newPassword += upper[Math.floor(Math.random() * upper.length)];
    }
    if (includeLowercase) {
      const lower = 'abcdefghijklmnopqrstuvwxyz'.replace(/[l]/g, '');
      newPassword += lower[Math.floor(Math.random() * lower.length)];
    }
    if (includeNumbers) {
      const numbers = '0123456789'.replace(/[10]/g, '');
      newPassword += numbers[Math.floor(Math.random() * numbers.length)];
    }
    if (includeSymbols) {
      const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
      newPassword += symbols[Math.floor(Math.random() * symbols.length)];
    }
    
    // 生成剩余的字符
    for (let i = newPassword.length; i < length; i++) {
      newPassword += charset[Math.floor(Math.random() * charsetLength)];
    }
    
    // 打乱密码字符顺序
    newPassword = newPassword.split('').sort(() => Math.random() - 0.5).join('');
    
    setPassword(newPassword);
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeSimilar, excludeAmbiguous]);

  const copyToClipboard = async () => {
    if (!password) return;
    
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const downloadPassword = () => {
    if (!password) return;

    const blob = new Blob([password], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `password_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getPasswordStrength = () => {
    if (!password) return { level: 0, label: '无', color: 'gray' };
    
    let strength = 0;
    
    // 长度评分
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    if (password.length >= 16) strength += 1;
    
    // 字符类型评分
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    // 熵值评分
    const uniqueChars = new Set(password).size;
    if (uniqueChars >= password.length * 0.7) strength += 1;
    
    if (strength <= 3) return { level: 1, label: '弱', color: 'red' };
    if (strength <= 5) return { level: 2, label: '中等', color: 'yellow' };
    if (strength <= 7) return { level: 3, label: '强', color: 'green' };
    return { level: 4, label: '很强', color: 'blue' };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Lock className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">随机密码生成器</h1>
          <p className="text-gray-600">生成安全、随机的密码</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Password Display */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">生成的密码</h2>
            
            <div className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  readOnly
                  placeholder="点击生成密码按钮..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg bg-gray-50 font-mono text-lg"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {/* Password Strength */}
              {password && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">密码强度</span>
                    <span className={`text-sm font-semibold text-${passwordStrength.color}-600`}>
                      {passwordStrength.label}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-${passwordStrength.color}-500`}
                      style={{ width: `${(passwordStrength.level / 4) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              <div className="flex space-x-2">
                <button
                  onClick={copyToClipboard}
                  disabled={!password}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? '已复制' : '复制密码'}</span>
                </button>
                
                <button
                  onClick={downloadPassword}
                  disabled={!password}
                  className="flex items-center justify-center space-x-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>下载</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">快速操作</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setLength(8);
                  setIncludeUppercase(true);
                  setIncludeLowercase(true);
                  setIncludeNumbers(true);
                  setIncludeSymbols(false);
                }}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                简单密码 (8位，字母+数字)
              </button>
              <button
                onClick={() => {
                  setLength(12);
                  setIncludeUppercase(true);
                  setIncludeLowercase(true);
                  setIncludeNumbers(true);
                  setIncludeSymbols(true);
                }}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                强密码 (12位，包含符号)
              </button>
              <button
                onClick={() => {
                  setLength(20);
                  setIncludeUppercase(true);
                  setIncludeLowercase(true);
                  setIncludeNumbers(true);
                  setIncludeSymbols(true);
                }}
                className="w-full text-left px-4 py-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                超强密码 (20位，全字符)
              </button>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">密码设置</h2>
            
            <div className="space-y-6">
              {/* Length */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  密码长度: {length}
                </label>
                <input
                  type="range"
                  min="4"
                  max="64"
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>4</span>
                  <span>64</span>
                </div>
              </div>

              {/* Character Types */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">包含字符类型</h3>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={includeUppercase}
                    onChange={(e) => setIncludeUppercase(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">大写字母 (A-Z)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={includeLowercase}
                    onChange={(e) => setIncludeLowercase(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">小写字母 (a-z)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={includeNumbers}
                    onChange={(e) => setIncludeNumbers(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">数字 (0-9)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={includeSymbols}
                    onChange={(e) => setIncludeSymbols(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">特殊字符 (!@#$%^&*)</span>
                </label>
              </div>

              {/* Advanced Options */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-700">高级选项</h3>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={excludeSimilar}
                    onChange={(e) => setExcludeSimilar(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">排除相似字符 (Il1O0)</span>
                </label>
                
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={excludeAmbiguous}
                    onChange={(e) => setExcludeAmbiguous(e.target.checked)}
                    className="mr-2"
                  />
                  <span className="text-gray-700">排除模糊字符 ({'{}[]()/\\"\'~,;:.<>'})</span>
                </label>
              </div>

              {/* Generate Button */}
              <button
                onClick={generatePassword}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Shuffle className="w-5 h-5" />
                <span>生成密码</span>
              </button>
            </div>
          </div>

          {/* Password Tips */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">密码安全提示</h3>
            <div className="text-sm text-blue-700 space-y-2">
              <p>• 使用至少12个字符的密码</p>
              <p>• 包含大小写字母、数字和特殊字符</p>
              <p>• 避免使用个人信息或常见单词</p>
              <p>• 为不同账户使用不同的密码</p>
              <p>• 定期更换重要账户的密码</p>
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="text-center">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>返回首页</span>
        </Link>
      </div>
    </div>
  );
};

export default PasswordGeneratorPage;
