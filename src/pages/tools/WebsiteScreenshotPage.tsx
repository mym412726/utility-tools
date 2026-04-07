import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Search, Download, AlertCircle, RefreshCw } from 'lucide-react';

const WebsiteScreenshotPage = () => {
  const [url, setUrl] = useState('');
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateScreenshot = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!url.trim()) {
      setError('请输入要截图的网址');
      return;
    }

    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = 'https://' + targetUrl;
      setUrl(targetUrl);
    }

    setLoading(true);
    setError('');
    setScreenshotUrl(null);

    // Use a free screenshot API like thum.io
    // Format: https://image.thum.io/get/width/1200/crop/800/https://example.com
    const width = device === 'desktop' ? 1280 : 375;
    const isMobile = device === 'mobile' ? 'iphoneX/' : '';
    
    // We append a timestamp to avoid browser caching
    const timestamp = new Date().getTime();
    const apiUrl = `https://image.thum.io/get/width/${width}/crop/800/${isMobile}${targetUrl}?t=${timestamp}`;

    // Test if image loads
    const img = new Image();
    img.onload = () => {
      setScreenshotUrl(apiUrl);
      setLoading(false);
    };
    img.onerror = () => {
      setError('截图生成失败，请检查网址是否可以访问或稍后再试');
      setLoading(false);
    };
    img.src = apiUrl;
  };

  const downloadScreenshot = async () => {
    if (!screenshotUrl) return;
    
    try {
      // Use fetch to get the image blob, then download
      // Since it's from thum.io, we might need a proxy for cors if we want to draw to canvas.
      // But we can just use an anchor tag with download attribute, or fetch it.
      // Wait, anchor with download won't work cross-origin. We must fetch.
      const response = await fetch(screenshotUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `screenshot_${new URL(url).hostname}_${device}.jpg`;
      link.click();
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      alert('下载失败，可能是因为跨域限制。您可以右键图片选择"另存为"');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Camera className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">网站截图</h1>
          <p className="text-gray-600">一键生成网页的高清截图，支持桌面端和移动端</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <form onSubmit={generateScreenshot} className="flex flex-col md:flex-row gap-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="输入网址 (如: https://example.com)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select
            value={device}
            onChange={(e) => setDevice(e.target.value as 'desktop' | 'mobile')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="desktop">桌面端 (1280px)</option>
            <option value="mobile">移动端 (375px)</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors md:w-auto w-full"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
            <span>{loading ? '生成中...' : '生成截图'}</span>
          </button>
        </form>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {screenshotUrl && !loading && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">截图结果</h2>
              <button
                onClick={downloadScreenshot}
                className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
              >
                <Download className="w-4 h-4" />
                <span>下载图片</span>
              </button>
            </div>
            
            <div className={`bg-gray-100 p-4 rounded-lg border border-gray-200 flex justify-center overflow-x-auto ${device === 'mobile' ? 'px-20' : ''}`}>
              <div className={`relative shadow-xl overflow-hidden rounded-md border border-gray-300 ${device === 'mobile' ? 'w-[375px]' : 'w-full max-w-4xl'}`}>
                {/* Browser-like header for desktop */}
                {device === 'desktop' && (
                  <div className="bg-gray-200 px-4 py-2 border-b border-gray-300 flex items-center space-x-2">
                    <div className="flex space-x-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="mx-auto bg-white px-3 py-0.5 rounded text-xs text-gray-500 w-1/2 text-center truncate">
                      {url}
                    </div>
                  </div>
                )}
                
                {/* Mobile notch for mobile */}
                {device === 'mobile' && (
                  <div className="absolute top-0 inset-x-0 h-6 bg-black z-10 rounded-b-xl mx-auto w-1/2"></div>
                )}
                
                <img 
                  src={screenshotUrl} 
                  alt="网站截图" 
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        )}
        
        {!loading && !error && !screenshotUrl && (
          <div className="p-12 text-center text-gray-500 bg-gray-50 rounded-lg border border-gray-200 border-dashed">
            输入网址并点击"生成截图"按钮获取网页截图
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

export default WebsiteScreenshotPage;