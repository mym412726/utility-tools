import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileCode, Search, AlertCircle } from 'lucide-react';

const HTTPHeadersViewerPage = () => {
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState<Record<string, string> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchHeaders = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('请输入要查询的网址');
      return;
    }

    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = 'https://' + targetUrl;
      setUrl(targetUrl);
    }

    setLoading(true);
    setError('');
    setHeaders(null);

    try {
      // Use hackertarget free API for fetching HTTP headers (CORS allowed usually, or proxy)
      // Since it's a pure frontend, we use allorigins to bypass CORS
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;
      const response = await fetch(proxyUrl);
      const data = await response.json();

      if (data.status?.http_code) {
        // Parse headers from allorigins response
        const parsedHeaders: Record<string, string> = {
          'Status Code': String(data.status.http_code),
          'Content-Type': data.status.content_type || 'Unknown',
          'Response Time': `${data.status.response_time}ms`,
        };
        setHeaders(parsedHeaders);
      } else {
        setError('无法获取该网站的HTTP头信息');
      }
    } catch (err) {
      setError('请求失败，请检查网址是否正确或稍后再试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <FileCode className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">HTTP头查看</h1>
          <p className="text-gray-600">查看目标网站的HTTP响应头信息</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <form onSubmit={fetchHeaders} className="flex flex-col md:flex-row gap-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="输入网址 (如: https://example.com)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors md:w-auto w-full"
          >
            <Search className="w-5 h-5" />
            <span>{loading ? '获取中...' : '获取响应头'}</span>
          </button>
        </form>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {headers && !loading && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">基本响应信息</h2>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <table className="w-full text-left">
                <tbody className="divide-y divide-gray-200">
                  {Object.entries(headers).map(([key, value]) => (
                    <tr key={key} className="hover:bg-gray-100">
                      <td className="py-3 px-4 font-semibold text-gray-700 w-1/3 align-top">{key}</td>
                      <td className="py-3 px-4 font-mono text-sm text-gray-600 break-all">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-500 mt-4 text-center">注：受限于浏览器CORS策略，当前仅显示基本响应信息</p>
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

export default HTTPHeadersViewerPage;