import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Search, MapPin, Server, Activity } from 'lucide-react';

interface IPData {
  ip: string;
  city: string;
  region: string;
  country_name: string;
  org: string;
  asn: string;
  latitude: number;
  longitude: number;
  timezone: string;
  error?: boolean;
  reason?: string;
}

const IPLookupPage = () => {
  const [ip, setIp] = useState('');
  const [data, setData] = useState<IPData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchIPInfo = async (queryIp: string = '') => {
    setLoading(true);
    setError('');
    try {
      // If queryIp is empty, it fetches the client's IP
      const url = queryIp ? `https://ipapi.co/${queryIp}/json/` : 'https://ipapi.co/json/';
      const response = await fetch(url);
      const result = await response.json();

      if (result.error) {
        setError(result.reason || '查询失败');
        setData(null);
      } else {
        setData(result);
      }
    } catch (err) {
      setError('网络请求失败，请检查网络连接或稍后再试');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIPInfo(); // Fetch current IP on load
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (ip.trim()) {
      fetchIPInfo(ip.trim());
    } else {
      fetchIPInfo();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Globe className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">IP查询</h1>
          <p className="text-gray-600">查询IP地址的地理位置、运营商等信息</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <form onSubmit={handleSearch} className="flex space-x-4">
          <input
            type="text"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="输入要查询的IP地址 (留空查询本机IP)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center space-x-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors"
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

        {data && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 flex items-start space-x-4">
                <Server className="w-6 h-6 text-blue-500 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">IP 地址</div>
                  <div className="text-xl font-bold text-gray-800 font-mono">{data.ip}</div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-green-500 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">地理位置</div>
                  <div className="text-lg font-semibold text-gray-800">
                    {data.country_name} {data.region} {data.city}
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 flex items-start space-x-4">
                <Activity className="w-6 h-6 text-purple-500 mt-1" />
                <div>
                  <div className="text-sm text-gray-500">运营商 (ISP)</div>
                  <div className="text-lg font-semibold text-gray-800">{data.org}</div>
                  {data.asn && <div className="text-sm text-gray-500">{data.asn}</div>}
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <h3 className="font-semibold text-gray-800 border-b pb-2">详细信息</h3>
              <div className="grid grid-cols-2 gap-y-3 text-sm">
                <div className="text-gray-500">国家/地区:</div>
                <div className="font-medium">{data.country_name}</div>
                
                <div className="text-gray-500">省份/州:</div>
                <div className="font-medium">{data.region}</div>
                
                <div className="text-gray-500">城市:</div>
                <div className="font-medium">{data.city}</div>
                
                <div className="text-gray-500">经纬度:</div>
                <div className="font-medium">{data.latitude}, {data.longitude}</div>
                
                <div className="text-gray-500">时区:</div>
                <div className="font-medium">{data.timezone}</div>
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

export default IPLookupPage;