import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Code, AlertCircle } from 'lucide-react';

interface MetaTag {
  name: string;
  content: string;
}

const MetaTagsCheckerPage = () => {
  const [url, setUrl] = useState('');
  const [tags, setTags] = useState<MetaTag[]>([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchMetaTags = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('请输入要检测的网址');
      return;
    }

    let targetUrl = url.trim();
    if (!/^https?:\/\//i.test(targetUrl)) {
      targetUrl = 'https://' + targetUrl;
      setUrl(targetUrl);
    }

    setLoading(true);
    setError('');
    setTags([]);
    setTitle('');

    try {
      // Proxy request using allorigins to bypass CORS
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;
      const response = await fetch(proxyUrl);
      const data = await response.json();

      if (data.contents) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(data.contents, 'text/html');
        
        // Extract title
        const pageTitle = doc.querySelector('title')?.innerText || '无标题';
        setTitle(pageTitle);

        // Extract meta tags
        const metaElements = doc.querySelectorAll('meta');
        const extractedTags: MetaTag[] = [];
        
        metaElements.forEach(meta => {
          const name = meta.getAttribute('name') || meta.getAttribute('property') || meta.getAttribute('itemprop') || meta.getAttribute('charset') || meta.getAttribute('http-equiv');
          const content = meta.getAttribute('content') || meta.getAttribute('charset') || '';
          
          if (name && content) {
            extractedTags.push({ name, content });
          }
        });

        // Filter duplicates and empty
        const uniqueTags = extractedTags.filter((tag, index, self) =>
          index === self.findIndex((t) => t.name === tag.name)
        );

        setTags(uniqueTags);
        
        if (uniqueTags.length === 0) {
          setError('未找到任何Meta标签');
        }
      } else {
        setError('无法获取该网站内容');
      }
    } catch (err) {
      setError('请求失败，请检查网址是否可以访问');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Code className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Meta标签检测</h1>
          <p className="text-gray-600">提取并分析网站的Meta标签、SEO和社交媒体分享标签</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
        <form onSubmit={fetchMetaTags} className="flex flex-col md:flex-row gap-4">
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
            <span>{loading ? '提取中...' : '提取标签'}</span>
          </button>
        </form>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {!loading && title && (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
              <h3 className="text-sm font-semibold text-blue-800 mb-1">网页标题 (Title)</h3>
              <p className="text-blue-900 text-lg">{title}</p>
            </div>

            {tags.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Meta 标签列表</h3>
                <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-100 border-b border-gray-200">
                        <th className="px-6 py-3 text-sm font-semibold text-gray-600 w-1/3">名称 (Name / Property)</th>
                        <th className="px-6 py-3 text-sm font-semibold text-gray-600 w-2/3">内容 (Content)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {tags.map((tag, index) => (
                        <tr key={index} className="hover:bg-white transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-blue-600 break-all align-top">
                            {tag.name}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-800 break-all">
                            {tag.content}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
        
        {!loading && !error && !title && (
          <div className="p-12 text-center text-gray-500 bg-gray-50 rounded-lg border border-gray-200 border-dashed">
            输入网址并点击"提取标签"按钮获取网页的Meta信息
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

export default MetaTagsCheckerPage;