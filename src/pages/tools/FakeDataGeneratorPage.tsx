import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Database, Copy, RefreshCw, Check, Download } from 'lucide-react';
import { fakerZH_CN as faker } from '@faker-js/faker';

const FakeDataGeneratorPage = () => {
  const [count, setCount] = useState<number>(5);
  const [format, setFormat] = useState<'json' | 'csv' | 'sql'>('json');
  const [tableName, setTableName] = useState<string>('users');
  const [output, setOutput] = useState<string>('');
  const [copied, setCopied] = useState(false);
  
  const [fields, setFields] = useState([
    { id: '1', name: 'id', type: 'uuid' },
    { id: '2', name: 'name', type: 'fullName' },
    { id: '3', name: 'email', type: 'email' },
    { id: '4', name: 'phone', type: 'phone' },
    { id: '5', name: 'address', type: 'address' },
  ]);

  const fieldTypes = [
    { value: 'uuid', label: 'UUID' },
    { value: 'fullName', label: '姓名' },
    { value: 'firstName', label: '名' },
    { value: 'lastName', label: '姓' },
    { value: 'email', label: '邮箱' },
    { value: 'phone', label: '电话' },
    { value: 'address', label: '地址' },
    { value: 'city', label: '城市' },
    { value: 'country', label: '国家' },
    { value: 'company', label: '公司' },
    { value: 'jobTitle', label: '职位' },
    { value: 'date', label: '日期 (过去一年)' },
    { value: 'amount', label: '金额 (10-1000)' },
    { value: 'paragraph', label: '段落文本' },
    { value: 'boolean', label: '布尔值' },
  ];

  const addField = () => {
    setFields([...fields, { id: Date.now().toString(), name: `field_${fields.length + 1}`, type: 'fullName' }]);
  };

  const removeField = (id: string) => {
    if (fields.length <= 1) return;
    setFields(fields.filter(f => f.id !== id));
  };

  const updateField = (id: string, key: 'name' | 'type', value: string) => {
    setFields(fields.map(f => f.id === id ? { ...f, [key]: value } : f));
  };

  const generateValue = (type: string) => {
    switch (type) {
      case 'uuid': return faker.string.uuid();
      case 'fullName': return faker.person.fullName();
      case 'firstName': return faker.person.firstName();
      case 'lastName': return faker.person.lastName();
      case 'email': return faker.internet.email();
      case 'phone': return faker.phone.number();
      case 'address': return faker.location.streetAddress();
      case 'city': return faker.location.city();
      case 'country': return faker.location.country();
      case 'company': return faker.company.name();
      case 'jobTitle': return faker.person.jobTitle();
      case 'date': return faker.date.past().toISOString();
      case 'amount': return faker.finance.amount({ min: 10, max: 1000, dec: 2 });
      case 'paragraph': return faker.lorem.paragraph();
      case 'boolean': return faker.datatype.boolean();
      default: return '';
    }
  };

  const generateData = () => {
    const data: any[] = [];
    
    for (let i = 0; i < count; i++) {
      const row: Record<string, any> = {};
      fields.forEach(field => {
        row[field.name] = generateValue(field.type);
      });
      data.push(row);
    }

    if (format === 'json') {
      setOutput(JSON.stringify(data, null, 2));
    } else if (format === 'csv') {
      const header = fields.map(f => f.name).join(',');
      const rows = data.map(row => 
        fields.map(f => {
          const val = row[f.name];
          // 如果包含逗号或双引号，则需要用双引号包围并转义内部的双引号
          if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
            return `"${val.replace(/"/g, '""')}"`;
          }
          return val;
        }).join(',')
      );
      setOutput([header, ...rows].join('\n'));
    } else if (format === 'sql') {
      const headerRow = fields.map(f => `\`${f.name}\``).join(', ');
      const rows = data.map(row => 
        `  (${fields.map(f => {
          const val = row[f.name];
          if (typeof val === 'boolean') return val ? 'TRUE' : 'FALSE';
          if (typeof val === 'number' || !isNaN(Number(val)) && f.type === 'amount') return val;
          return `'${String(val).replace(/'/g, "''")}'`;
        }).join(', ')})`
      );
      setOutput(`INSERT INTO \`${tableName}\` (${headerRow}) VALUES\n${rows.join(',\n')};`);
    }
  };

  const copyToClipboard = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('复制失败:', error);
    }
  };

  const downloadFile = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    let ext = 'json';
    if (format === 'csv') ext = 'csv';
    if (format === 'sql') ext = 'sql';
    
    link.download = `fake_data_${Date.now()}.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  React.useEffect(() => {
    generateData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <Database className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">假数据生成器</h1>
          <p className="text-gray-600">生成用于测试的随机数据（JSON/CSV/SQL）</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">生成设置</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    生成数量: {count}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="1000"
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="w-1/3">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    输出格式
                  </label>
                  <select
                    value={format}
                    onChange={(e) => setFormat(e.target.value as any)}
                    className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="json">JSON</option>
                    <option value="csv">CSV</option>
                    <option value="sql">SQL</option>
                  </select>
                </div>
              </div>
              
              {format === 'sql' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SQL 表名
                  </label>
                  <input
                    type="text"
                    value={tableName}
                    onChange={(e) => setTableName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>

            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-800">字段定义</h3>
              <button
                onClick={addField}
                className="text-sm px-3 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors"
              >
                + 添加字段
              </button>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {fields.map((field, index) => (
                <div key={field.id} className="flex space-x-2 items-center bg-gray-50 p-2 rounded-lg">
                  <div className="w-6 text-center text-gray-400 text-sm">{index + 1}</div>
                  <input
                    type="text"
                    value={field.name}
                    onChange={(e) => updateField(field.id, 'name', e.target.value)}
                    placeholder="字段名"
                    className="flex-1 px-2 py-1.5 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <select
                    value={field.type}
                    onChange={(e) => updateField(field.id, 'type', e.target.value)}
                    className="flex-1 px-2 py-1.5 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    {fieldTypes.map(t => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                  <button
                    onClick={() => removeField(field.id)}
                    disabled={fields.length <= 1}
                    className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                onClick={generateData}
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>生成数据</span>
              </button>
            </div>
          </div>
        </div>

        {/* Output */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">生成结果</h2>
              <div className="flex space-x-2">
                <button
                  onClick={copyToClipboard}
                  disabled={!output}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 disabled:opacity-50 transition-colors text-sm"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? '已复制' : '复制'}</span>
                </button>
                <button
                  onClick={downloadFile}
                  disabled={!output}
                  className="flex items-center space-x-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 disabled:opacity-50 transition-colors text-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>下载文件</span>
                </button>
              </div>
            </div>
            
            <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden">
              <textarea
                value={output}
                readOnly
                className="w-full h-full min-h-[500px] p-4 bg-gray-50 resize-none focus:outline-none font-mono text-sm text-gray-700 whitespace-pre custom-scrollbar"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          to="/tools/generator-tools"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>返回生成工具</span>
        </Link>
      </div>
    </div>
  );
};

export default FakeDataGeneratorPage;