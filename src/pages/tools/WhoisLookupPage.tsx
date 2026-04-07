import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Search } from 'lucide-react';

const WhoisLookupPage = () => {
  const [domain, setDomain] = useState('');
  const [whoisData, setWhoisData] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWhoisInfo = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!domain.trim()) {
      setError('请输入要查询的域名或IP地址');
      return;
    }

    setLoading(true);
    setError('');
    setWhoisData('');

    try {
      // Use an alternative CORS-friendly free API for WHOIS (WhoisXMLAPI or similar open services via proxy)
      // allorigins is sometimes rate-limited. Let's try another public WHOIS JSON API that supports CORS natively.
      const response = await fetch(`https://api.devnc.com/whois?domain=${domain}`);
      
      if (!response.ok) {
        throw new Error('API Response Error');
      }

      const data = await response.json();

      if (data && data.raw) {
        setWhoisData(data.raw);
      } else if (data && data.domainName) {
        setWhoisData(JSON.stringify(data, null, 2));
      } else {
        setError('查询失败或未找到该域名的Whois信息');
      }
    } catch (err) {
      // Fallback API if the primary one fails
      try {
        const fallbackResponse = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(`https://networkcalc.com/api/whois/${domain}`)}`);
        const fallbackData = await fallbackResponse.json();
        const parsed = JSON.parse(fallbackData.contents);
        
        if (parsed.status === 'OK' && parsed.whois && parsed.whois.raw) {
          setWhoisData(parsed.whois.raw);
        } else {
          setError('未找到该域名的Whois信息');
        }
      } catch (fallbackErr) {
        setError('网络请求失败，请检查网络连接或稍后再试');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Globe className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Whois查询</h1>
          <p className="text-gray-600">查询域名注册信息、联系人及DNS服务器</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <form onSubmit={fetchWhoisInfo} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="输入域名或IP地址 (如: example.com)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors md:w-auto w-full"
          >
            <Search className="w-5 h-5" />
            <span>{loading ? '查询中...' : '查询'}</span>
          </button>
        </form>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
            {error}
          </div>
        )}

        {!loading && whoisData && (
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 overflow-x-auto">
            <pre className="text-sm font-mono text-gray-800 whitespace-pre-wrap word-break">
              {whoisData}
            </pre>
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

export default WhoisLookupPage;