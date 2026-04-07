import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Copy, Download, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import TurndownService from 'turndown';

const HtmlToMarkdownPage: React.FC = () => {
  const navigate = useNavigate();
  const [htmlInput, setHtmlInput] = useState<string>('<h1>Hello World</h1>\n<p>这是一段 <strong>HTML</strong> 文本。</p>\n<ul>\n  <li>列表项 1</li>\n  <li>列表项 2</li>\n</ul>');
  const [mdOutput, setMdOutput] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleConvert = () => {
    try {
      setError('');
      if (!htmlInput.trim()) {
        setMdOutput('');
        return;
      }
      
      const turndownService = new TurndownService({
        headingStyle: 'atx',
        hr: '---',
        bulletListMarker: '-',
        codeBlockStyle: 'fenced',
        emDelimiter: '*'
      });
      
      const markdown = turndownService.turndown(htmlInput);
      setMdOutput(markdown);
    } catch (err) {
      setError('HTML 解析失败。');
      setMdOutput('');
    }
  };

  const handleCopy = () => {
    if (mdOutput) {
      navigator.clipboard.writeText(mdOutput);
      alert('已复制到剪贴板！');
    }
  };

  const handleDownload = () => {
    if (!mdOutput) return;
    const blob = new Blob([mdOutput], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'converted_document.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={() => navigate('/conversion-tools')} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold">HTML转Markdown</h1>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">HTML 输入</h2>
            <button
              onClick={() => setHtmlInput('')}
              className="text-zinc-500 hover:text-red-500 transition-colors p-1"
              title="清空"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
          <textarea
            value={htmlInput}
            onChange={(e) => setHtmlInput(e.target.value)}
            className="flex-1 w-full p-4 font-mono text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="在此粘贴 HTML 代码..."
            spellCheck={false}
          />
          <button
            onClick={handleConvert}
            className="mt-4 w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span>转换为 Markdown</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Markdown 输出</h2>
            <div className="flex space-x-2">
              <button
                onClick={handleCopy}
                disabled={!mdOutput}
                className="text-zinc-500 hover:text-blue-600 transition-colors p-1 disabled:opacity-50"
                title="复制"
              >
                <Copy className="w-5 h-5" />
              </button>
              <button
                onClick={handleDownload}
                disabled={!mdOutput}
                className="text-zinc-500 hover:text-green-600 transition-colors p-1 disabled:opacity-50"
                title="下载"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
          <textarea
            value={mdOutput}
            readOnly
            className="flex-1 w-full p-4 font-mono text-sm bg-zinc-50 border border-zinc-300 rounded-lg focus:outline-none resize-none"
            placeholder="转换后的 Markdown 结果将显示在这里..."
          />
        </div>
      </div>
    </div>
  );
};

export default HtmlToMarkdownPage;
