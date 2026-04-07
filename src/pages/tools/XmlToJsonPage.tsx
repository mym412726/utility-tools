import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Copy, Download, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const XmlToJsonPage: React.FC = () => {
  const navigate = useNavigate();
  const [xmlInput, setXmlInput] = useState<string>('<?xml version="1.0" encoding="UTF-8"?>\n<root>\n  <user>\n    <id>1</id>\n    <name>张三</name>\n    <age>25</age>\n  </user>\n</root>');
  const [jsonOutput, setJsonOutput] = useState<string>('');
  const [error, setError] = useState<string>('');

  const xmlToJson = (xmlNode: any): any => {
    let obj: any = {};
    if (xmlNode.nodeType === 1) {
      if (xmlNode.attributes.length > 0) {
        obj['@attributes'] = {};
        for (let j = 0; j < xmlNode.attributes.length; j++) {
          const attribute = xmlNode.attributes.item(j);
          obj['@attributes'][attribute.nodeName] = attribute.nodeValue;
        }
      }
    } else if (xmlNode.nodeType === 3) {
      obj = xmlNode.nodeValue.trim();
    }
    if (xmlNode.hasChildNodes()) {
      for (let i = 0; i < xmlNode.childNodes.length; i++) {
        const item = xmlNode.childNodes.item(i);
        const nodeName = item.nodeName;
        if (typeof obj[nodeName] === 'undefined') {
          if (item.nodeType === 3) {
            const val = item.nodeValue.trim();
            if (val !== '') obj = val;
          } else {
            obj[nodeName] = xmlToJson(item);
          }
        } else {
          if (typeof obj[nodeName].push === 'undefined') {
            const old = obj[nodeName];
            obj[nodeName] = [];
            obj[nodeName].push(old);
          }
          obj[nodeName].push(xmlToJson(item));
        }
      }
    }
    return obj;
  };

  const handleConvert = () => {
    try {
      setError('');
      if (!xmlInput.trim()) {
        setJsonOutput('');
        return;
      }
      
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlInput, "text/xml");
      
      const parserError = xmlDoc.getElementsByTagName("parsererror");
      if (parserError.length > 0) {
        setError('XML 解析错误：' + parserError[0].textContent);
        setJsonOutput('');
        return;
      }

      const result = xmlToJson(xmlDoc);
      // Simplify structure slightly for cleaner output if needed, but this raw is fine
      setJsonOutput(JSON.stringify(result, null, 2));
    } catch (err) {
      setError('转换失败，请检查 XML 格式。');
      setJsonOutput('');
    }
  };

  const handleCopy = () => {
    if (jsonOutput) {
      navigator.clipboard.writeText(jsonOutput);
      alert('已复制到剪贴板！');
    }
  };

  const handleDownload = () => {
    if (!jsonOutput) return;
    const blob = new Blob([jsonOutput], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'converted_data.json';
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
        <h1 className="text-2xl font-bold">XML转JSON</h1>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">XML 输入</h2>
            <button
              onClick={() => setXmlInput('')}
              className="text-zinc-500 hover:text-red-500 transition-colors p-1"
              title="清空"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
          <textarea
            value={xmlInput}
            onChange={(e) => setXmlInput(e.target.value)}
            className="flex-1 w-full p-4 font-mono text-sm border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="在此粘贴XML代码..."
            spellCheck={false}
          />
          <button
            onClick={handleConvert}
            className="mt-4 w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span>转换为 JSON</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">JSON 输出</h2>
            <div className="flex space-x-2">
              <button
                onClick={handleCopy}
                disabled={!jsonOutput}
                className="text-zinc-500 hover:text-blue-600 transition-colors p-1 disabled:opacity-50"
                title="复制"
              >
                <Copy className="w-5 h-5" />
              </button>
              <button
                onClick={handleDownload}
                disabled={!jsonOutput}
                className="text-zinc-500 hover:text-green-600 transition-colors p-1 disabled:opacity-50"
                title="下载"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
          <textarea
            value={jsonOutput}
            readOnly
            className="flex-1 w-full p-4 font-mono text-sm bg-zinc-50 border border-zinc-300 rounded-lg focus:outline-none resize-none"
            placeholder="转换后的JSON结果将显示在这里..."
          />
        </div>
      </div>
    </div>
  );
};

export default XmlToJsonPage;
