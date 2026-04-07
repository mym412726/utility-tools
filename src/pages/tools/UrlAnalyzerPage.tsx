import React, { useState } from 'react';
import { Link2, Copy, Check, AlertCircle } from 'lucide-react';

const UrlAnalyzerPage: React.FC = () => {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const getUrlData = () => {
    if (!url) return null;
    
    try {
      // 尝试添加协议以便解析
      let targetUrl = url;
      if (!targetUrl.startsWith('http://') && !targetUrl.startsWith('https://') && !targetUrl.startsWith('ftp://')) {
        targetUrl = 'http://' + targetUrl;
      }
      
      const parsed = new URL(targetUrl);
      const params: Record<string, string> = {};
      parsed.searchParams.forEach((value, key) => {
        params[key] = value;
      });

      return {
        href: parsed.href,
        protocol: parsed.protocol.replace(':', ''),
        host: parsed.host,
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === 'https:' ? '443' : parsed.protocol === 'http:' ? '80' : ''),
        pathname: parsed.pathname,
        search: parsed.search,
        hash: parsed.hash,
        params,
        origin: parsed.origin
      };
    } catch (e) {
      return null;
    }
  };

  const urlData = getUrlData();
  const isValid = urlData !== null || url === '';

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Link2 className="w-8 h-8 text-blue-600" />
          URL 分析
        </h1>
        <p className="text-gray-600">
          解析和提取 URL 中的各个组成部分，如协议、域名、路径、查询参数等。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          输入 URL
        </label>
        <textarea
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="例如: https://www.example.com:8080/path/to/page?query=string&id=123#section"
          className={`w-full h-24 p-4 border rounded-lg focus:ring-2 outline-none resize-none
            ${!isValid && url ? 'border-red-300 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'}`}
        />
        {!isValid && url && (
          <div className="mt-2 text-sm text-red-600 flex items-center gap-1">
            <AlertCircle className="w-4 h-4" />
            无效的 URL 格式
          </div>
        )}
      </div>

      {urlData && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800">基本信息</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {[
                { label: '完整链接', value: urlData.href, id: 'href' },
                { label: '协议 (Protocol)', value: urlData.protocol, id: 'protocol' },
                { label: '域名 (Hostname)', value: urlData.hostname, id: 'hostname' },
                { label: '端口 (Port)', value: urlData.port, id: 'port' },
                { label: '路径 (Pathname)', value: urlData.pathname, id: 'pathname' },
                { label: '查询字符串 (Search)', value: urlData.search, id: 'search' },
                { label: '哈希片段 (Hash)', value: urlData.hash, id: 'hash' },
              ].map((item) => (
                <div key={item.id} className="p-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-4 hover:bg-gray-50 transition-colors">
                  <div className="md:w-48 font-medium text-gray-600">{item.label}</div>
                  <div className="flex-1 font-mono text-sm break-all text-gray-800 bg-gray-100/50 p-2 rounded">
                    {item.value || <span className="text-gray-400 italic">空</span>}
                  </div>
                  {item.value && (
                    <button
                      onClick={() => handleCopy(item.value, item.id)}
                      className="text-gray-400 hover:text-blue-600 p-2 transition-colors self-start md:self-center"
                      title="复制"
                    >
                      {copied === item.id ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {Object.keys(urlData.params).length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-800">查询参数 (Query Parameters)</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {Object.entries(urlData.params).map(([key, value]) => (
                  <div key={key} className="p-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-4 hover:bg-gray-50 transition-colors">
                    <div className="md:w-48 font-medium text-gray-600 bg-gray-100 p-2 rounded truncate" title={key}>
                      {key}
                    </div>
                    <div className="flex-1 font-mono text-sm break-all text-gray-800 bg-gray-50 p-2 rounded border border-gray-100">
                      {value}
                    </div>
                    <button
                      onClick={() => handleCopy(value, `param-${key}`)}
                      className="text-gray-400 hover:text-blue-600 p-2 transition-colors self-start md:self-center"
                      title="复制值"
                    >
                      {copied === `param-${key}` ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UrlAnalyzerPage;
