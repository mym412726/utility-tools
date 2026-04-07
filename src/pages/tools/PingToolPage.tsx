import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Search, AlertCircle } from 'lucide-react';

const PingToolPage = () => {
  const [domain, setDomain] = useState('');
  const [pingResult, setPingResult] = useState<{ status: string; time?: number; ip?: string; error?: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;

    let target = domain.trim();
    // remove http/https if present
    target = target.replace(/^https?:\/\//i, '').split('/')[0];
    setDomain(target);

    setLoading(true);
    setPingResult(null);

    try {
      // Because we can't do real ICMP ping from browser, we simulate an HTTP ping via a CORS proxy or an API that provides ping.
      // Here we use a trick to measure connection time to a proxy, or just use networkcalc's ping api if it exists.
      // Since networkcalc has no explicit ping, we can measure fetch time via allorigins.
      const startTime = performance.now();
      // Using Cloudflare DNS API for a fast, reliable "ping" indicator
      const response = await fetch(`https://cloudflare-dns.com/dns-query?name=${target}&type=A`, {
        headers: { 'accept': 'application/dns-json' },
        cache: 'no-store'
      });
      const data = await response.json();
      const endTime = performance.now();
      
      const time = Math.round(endTime - startTime);

      if (data.Status === 0 && data.Answer && data.Answer.length > 0) {
        setPingResult({
          status: 'success',
          time: time,
          ip: data.Answer[0].data
        });
      } else {
        setPingResult({
          status: 'error',
          error: '目标不可达或无法解析',
        });
      }
    } catch (err) {
      setPingResult({
        status: 'error',
        error: '网络请求失败，请检查网络连接',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Activity className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Ping 工具 (HTTP)</h1>
          <p className="text-gray-600">测试与目标网站的连通性和响应延迟</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <form onSubmit={handlePing} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="输入域名或IP (如: example.com)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center space-x-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-blue-300 transition-colors md:w-auto w-full"
          >
            <Search className="w-5 h-5" />
            <span>{loading ? '测试中...' : '开始 Ping'}</span>
          </button>
        </form>

        {pingResult?.status === 'error' && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <span>{pingResult.error}</span>
          </div>
        )}

        {pingResult?.status === 'success' && (
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 text-center">
            <div className="text-sm text-gray-500 mb-2">解析耗时 (Ping 模拟)</div>
            <div className="text-5xl font-bold text-blue-600 font-mono">
              {pingResult.time} <span className="text-2xl text-gray-500">ms</span>
            </div>
            {pingResult.ip && (
              <div className="mt-3 text-sm font-mono text-gray-700 bg-gray-200 px-3 py-1 inline-block rounded">
                IP: {pingResult.ip}
              </div>
            )}
            <div className="mt-4 text-xs text-gray-400">
              * 纯前端无法发送真实 ICMP Ping，此数据基于安全 DNS 解析时间估算。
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

export default PingToolPage;