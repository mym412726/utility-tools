import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Palette, Copy, RefreshCw, Download, Check } from 'lucide-react';

const ColorConverterPage = () => {
  const [hexInput, setHexInput] = useState('#3B82F6');
  const [rgbInput, setRgbInput] = useState({ r: 59, g: 130, b: 246 });
  const [hslInput, setHslInput] = useState({ h: 217, s: 91, l: 60 });
  const [copied, setCopied] = useState('');

  // 颜色转换函数
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255;
    g /= 255;
    b /= 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const hslToRgb = (h: number, s: number, l: number) => {
    h /= 360;
    s /= 100;
    l /= 100;

    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    let r, g, b;

    if (s === 0) {
      r = g = b = l;
    } else {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue2rgb(p, q, h + 1/3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1/3);
    }

    return {
      r: Math.round(r * 255),
      g: Math.round(g * 255),
      b: Math.round(b * 255)
    };
  };

  // 处理HEX输入变化
  const handleHexChange = (value: string) => {
    setHexInput(value);
    const rgb = hexToRgb(value);
    if (rgb) {
      setRgbInput(rgb);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      setHslInput(hsl);
    }
  };

  // 处理RGB输入变化
  const handleRgbChange = (channel: 'r' | 'g' | 'b', value: number) => {
    const newRgb = { ...rgbInput, [channel]: Math.max(0, Math.min(255, value)) };
    setRgbInput(newRgb);
    
    const hex = rgbToHex(newRgb.r, newRgb.g, newRgb.b);
    setHexInput(hex);
    
    const hsl = rgbToHsl(newRgb.r, newRgb.g, newRgb.b);
    setHslInput(hsl);
  };

  // 处理HSL输入变化
  const handleHslChange = (channel: 'h' | 's' | 'l', value: number) => {
    let newHsl = { ...hslInput };
    
    if (channel === 'h') {
      newHsl.h = Math.max(0, Math.min(360, value));
    } else {
      newHsl[channel] = Math.max(0, Math.min(100, value));
    }
    
    setHslInput(newHsl);
    
    const rgb = hslToRgb(newHsl.h, newHsl.s, newHsl.l);
    setRgbInput(rgb);
    
    const hex = rgbToHex(rgb.r, rgb.g, rgb.b);
    setHexInput(hex);
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(''), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const generateRandomColor = () => {
    const randomHex = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0').toUpperCase();
    handleHexChange(randomHex);
  };

  const presetColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
    '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2'
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Palette className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">颜色转换</h1>
          <p className="text-gray-600">HEX、RGB、HSL 颜色格式互转</p>
        </div>
      </div>

      {/* Color Preview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div 
          className="w-full h-32 rounded-lg border-2 border-gray-200 flex items-center justify-center text-white font-bold text-xl shadow-inner"
          style={{ backgroundColor: hexInput }}
        >
          {hexInput}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* HEX Input */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">HEX 颜色</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                HEX 值
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={hexInput}
                  onChange={(e) => handleHexChange(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                  placeholder="#000000"
                />
                <button
                  onClick={() => copyToClipboard(hexInput, 'hex')}
                  className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  {copied === 'hex' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            <button
              onClick={generateRandomColor}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>随机颜色</span>
            </button>
          </div>
        </div>

        {/* RGB Input */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">RGB 颜色</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  R (红色)
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    min="0"
                    max="255"
                    value={rgbInput.r}
                    onChange={(e) => handleRgbChange('r', Number(e.target.value))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => copyToClipboard(rgbInput.r.toString(), 'r')}
                    className="px-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    {copied === 'r' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  G (绿色)
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    min="0"
                    max="255"
                    value={rgbInput.g}
                    onChange={(e) => handleRgbChange('g', Number(e.target.value))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => copyToClipboard(rgbInput.g.toString(), 'g')}
                    className="px-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    {copied === 'g' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  B (蓝色)
                </label>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    min="0"
                    max="255"
                    value={rgbInput.b}
                    onChange={(e) => handleRgbChange('b', Number(e.target.value))}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={() => copyToClipboard(rgbInput.b.toString(), 'b')}
                    className="px-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    {copied === 'b' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <button
                onClick={() => copyToClipboard(`rgb(${rgbInput.r}, ${rgbInput.g}, ${rgbInput.b})`, 'rgb')}
                className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
              >
                {copied === 'rgb' ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                复制 RGB({rgbInput.r}, {rgbInput.g}, {rgbInput.b})
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* HSL Input */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">HSL 颜色</h2>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              H (色相)
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                min="0"
                max="360"
                value={hslInput.h}
                onChange={(e) => handleHslChange('h', Number(e.target.value))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => copyToClipboard(hslInput.h.toString(), 'h')}
                className="px-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                {copied === 'h' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              S (饱和度 %)
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                min="0"
                max="100"
                value={hslInput.s}
                onChange={(e) => handleHslChange('s', Number(e.target.value))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => copyToClipboard(hslInput.s.toString(), 's')}
                className="px-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                {copied === 's' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              L (亮度 %)
            </label>
            <div className="flex space-x-2">
              <input
                type="number"
                min="0"
                max="100"
                value={hslInput.l}
                onChange={(e) => handleHslChange('l', Number(e.target.value))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => copyToClipboard(hslInput.l.toString(), 'l')}
                className="px-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                {copied === 'l' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <button
            onClick={() => copyToClipboard(`hsl(${hslInput.h}, ${hslInput.s}%, ${hslInput.l}%)`, 'hsl')}
            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            {copied === 'hsl' ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
            复制 HSL({hslInput.h}, {hslInput.s}%, {hslInput.l}%)
          </button>
        </div>
      </div>

      {/* Preset Colors */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">预设颜色</h2>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
          {presetColors.map((color, index) => (
            <button
              key={index}
              onClick={() => handleHexChange(color)}
              className="w-12 h-12 rounded-lg border-2 border-gray-200 hover:border-gray-400 transition-colors shadow-sm"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">颜色格式说明</h3>
        <div className="text-sm text-blue-700 space-y-2">
          <p>• <strong>HEX:</strong> 十六进制颜色，如 #FF0000 表示红色</p>
          <p>• <strong>RGB:</strong> 红绿蓝三原色，范围 0-255</p>
          <p>• <strong>HSL:</strong> 色相、饱和度、亮度，更符合人类感知</p>
          <p>• 所有转换都在浏览器本地完成，保护您的隐私</p>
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

export default ColorConverterPage;