import React, { useState, useEffect } from 'react';
import { FileText, Copy, Check, Trash2, Eye, Code } from 'lucide-react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

const MarkdownPreviewerPage: React.FC = () => {
  const [markdown, setMarkdown] = useState<string>('# Markdown 预览\n\n在这里输入 Markdown 文本，右侧会实时显示预览效果。\n\n## 支持的语法\n\n* **粗体**\n* *斜体*\n* ~~删除线~~\n* `行内代码`\n\n```javascript\n// 代码块\nconsole.log("Hello, World!");\n```\n\n> 引用文本\n\n1. 有序列表\n2. 第二项\n\n[链接](https://example.com)\n\n![图片](https://via.placeholder.com/150)');
  const [html, setHtml] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'split' | 'edit' | 'preview'>('split');

  useEffect(() => {
    const rawHtml = marked.parse(markdown) as string;
    const cleanHtml = DOMPurify.sanitize(rawHtml);
    setHtml(cleanHtml);
  }, [markdown]);

  const handleCopyHtml = () => {
    if (!html) return;
    navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <FileText className="w-8 h-8 text-blue-600" />
          Markdown 预览
        </h1>
        <p className="text-gray-600">
          实时编写和预览 Markdown 文档，支持导出 HTML 代码。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-[800px]">
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('edit')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'edit' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              <Code className="w-4 h-4 inline-block mr-1" />
              编辑
            </button>
            <button
              onClick={() => setViewMode('split')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'split' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              <FileText className="w-4 h-4 inline-block mr-1" />
              分屏
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'preview' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:bg-gray-200'}`}
            >
              <Eye className="w-4 h-4 inline-block mr-1" />
              预览
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setMarkdown('')}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="清空"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopyHtml}
              className="flex items-center gap-1 px-3 py-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-sm font-medium"
              title="复制 HTML"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? '已复制 HTML' : '复制 HTML'}
            </button>
          </div>
        </div>

        <div className="flex-1 flex gap-6 overflow-hidden">
          {(viewMode === 'split' || viewMode === 'edit') && (
            <div className={`flex-1 flex flex-col ${viewMode === 'edit' ? 'max-w-4xl mx-auto w-full' : ''}`}>
              <label className="block text-sm font-medium text-gray-700 mb-2">Markdown 源码</label>
              <textarea
                value={markdown}
                onChange={(e) => setMarkdown(e.target.value)}
                className="flex-1 w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none font-mono text-sm leading-relaxed"
              />
            </div>
          )}
          
          {(viewMode === 'split' || viewMode === 'preview') && (
            <div className={`flex-1 flex flex-col ${viewMode === 'preview' ? 'max-w-4xl mx-auto w-full' : ''}`}>
              <label className="block text-sm font-medium text-gray-700 mb-2">实时预览</label>
              <div 
                className="flex-1 w-full p-6 border border-gray-200 rounded-lg bg-gray-50 overflow-auto prose max-w-none prose-blue"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarkdownPreviewerPage;
