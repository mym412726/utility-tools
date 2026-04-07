import React, { useState } from 'react';
import { Activity, Globe, Zap, AlertCircle, Clock, Download } from 'lucide-react';

const PageSpeedPage: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<{
    totalTime: number;
    ttfb: number;
    downloadTime: number;
    size: number;
  } | null>(null);

  const handleTest = async () => {
    if (!url) {
      setError('请输入URL');
      return;
    }

    let targetUrl = url;
    if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://')) {
      targetUrl = 'https://' + targetUrl;
    }

    setLoading(true);
    setError('');
    setResults(null);

    try {
      const startTime = performance.now();
      
      // 使用代理来避免CORS问题，这只是一个简易的测速，实际受代理服务器影响较大
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`;
      
      const response = await fetch(proxyUrl, { cache: 'no-store' });
      const ttfbTime = performance.now();
      
      if (!response.ok) {
        throw new Error(`HTTP 错误! 状态码: ${response.status}`);
      }

      const blob = await response.blob();
      const endTime = performance.now();

      setResults({
        totalTime: endTime - startTime,
        ttfb: ttfbTime - startTime,
        downloadTime: endTime - ttfbTime,
        size: blob.size,
      });
    } catch (err: any) {
      setError(err.message || '测速失败，请检查URL或稍后再试。注意：部分网站可能拒绝代理访问。');
    } finally {
      setLoading(false);
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getScoreColor = (time: number) => {
    if (time < 1000) return 'text-green-500';
    if (time < 3000) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreBg = (time: number) => {
    if (time < 1000) return 'bg-green-100 text-green-800 border-green-200';
    if (time < 3000) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const getEvaluation = (time: number) => {
    if (time < 1000) return '优秀';
    if (time < 3000) return '一般';
    return '较慢';
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Activity className="w-8 h-8 text-blue-600" />
          页面测速（简版）
        </h1>
        <p className="text-gray-600">
          测试网页的加载速度。注意：由于浏览器限制，此测试通过代理服务器进行，结果仅供参考。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              网页 URL
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Globe className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTest()}
                placeholder="例如: example.com 或 https://www.example.com"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleTest}
              disabled={loading}
              className={`w-full md:w-auto px-6 py-2 rounded-lg font-medium text-white transition-colors flex items-center justify-center gap-2
                ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  测试中...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  开始测试
                </>
              )}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-start gap-2 border border-red-100">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <p>{error}</p>
          </div>
        )}
      </div>

      {results && (
        <div className="space-y-6">
          <div className={`p-6 rounded-xl border flex items-center justify-between ${getScoreBg(results.totalTime)}`}>
            <div>
              <h2 className="text-xl font-bold mb-1">综合评价：{getEvaluation(results.totalTime)}</h2>
              <p className="opacity-80">
                测试页面：{url.startsWith('http') ? url : `https://${url}`}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black">
                {results.totalTime.toFixed(0)} <span className="text-lg font-medium">ms</span>
              </div>
              <p className="opacity-80">总耗时</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="font-medium text-gray-800">首字节时间 (TTFB)</h3>
              </div>
              <div className={`text-2xl font-bold ${getScoreColor(results.ttfb)}`}>
                {results.ttfb.toFixed(0)} ms
              </div>
              <p className="text-sm text-gray-500 mt-2">
                从发送请求到接收到第一个字节的时间，反映服务器响应速度。
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                  <Download className="w-6 h-6" />
                </div>
                <h3 className="font-medium text-gray-800">内容下载时间</h3>
              </div>
              <div className="text-2xl font-bold text-gray-800">
                {results.downloadTime.toFixed(0)} ms
              </div>
              <p className="text-sm text-gray-500 mt-2">
                从接收到第一个字节到内容完全下载完成的时间。
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                  <Activity className="w-6 h-6" />
                </div>
                <h3 className="font-medium text-gray-800">页面大小</h3>
              </div>
              <div className="text-2xl font-bold text-gray-800">
                {formatSize(results.size)}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                下载的 HTML 内容总大小（不包含外部 CSS/JS/图片）。
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PageSpeedPage;
