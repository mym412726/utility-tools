import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Search, Server } from 'lucide-react';

interface DNSRecord {
  type: string;
  target: string;
  ttl?: number;
  priority?: number;
  data?: string;
}

const DNSLookupPage = () => {
  const [domain, setDomain] = useState('');
  const [recordType, setRecordType] = useState('A');
  const [records, setRecords] = useState<DNSRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const recordTypes = ['A', 'AAAA', 'MX', 'CNAME', 'TXT', 'NS', 'SOA', 'SRV', 'CAA'];

  const fetchDNSInfo = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!domain.trim()) {
      setError('请输入要查询的域名');
      return;
    }

    setLoading(true);
    setError('');
    setRecords([]);

    try {
      // Using Cloudflare DNS over HTTPS API as it supports CORS out of the box
      const response = await fetch(`https://cloudflare-dns.com/dns-query?name=${domain}&type=${recordType}`, {
        headers: {
          'accept': 'application/dns-json'
        }
      });
      const data = await response.json();

      if (data.Status !== 0) {
        setError(data.Comment || '查询失败或域名不存在');
      } else if (data.Answer) {
        const parsedRecords = data.Answer.map((ans: any) => ({
          type: recordType,
          target: ans.data,
          ttl: ans.TTL,
        }));
        setRecords(parsedRecords);
      } else {
        setRecords([]);
        setError(`未找到类型为 ${recordType} 的记录`);
      }
    } catch (err) {
      setError('网络请求失败，请检查网络连接或稍后再试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Server className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">DNS查询</h1>
          <p className="text-gray-600">查询域名的各类DNS记录</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <form onSubmit={fetchDNSInfo} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex space-x-2">
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="输入域名 (如: example.com)"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={recordType}
              onChange={(e) => setRecordType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {recordTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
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

        {!loading && records.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-sm font-semibold text-gray-600">类型</th>
                  <th className="px-6 py-3 text-sm font-semibold text-gray-600">记录值 / 目标</th>
                  <th className="px-6 py-3 text-sm font-semibold text-gray-600">TTL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {records.map((record, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-blue-600">{record.type}</td>
                    <td className="px-6 py-4 text-sm font-mono text-gray-800 break-all">{record.target}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{record.ttl} 秒</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {!loading && !error && domain && records.length === 0 && (
          <div className="p-8 text-center text-gray-500 bg-gray-50 rounded-lg border border-gray-200 border-dashed">
            没有找到相关记录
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

export default DNSLookupPage;