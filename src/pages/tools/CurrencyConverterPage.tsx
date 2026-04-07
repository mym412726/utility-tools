import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRightLeft, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CurrencyConverterPage: React.FC = () => {
  const navigate = useNavigate();
  const [rates, setRates] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('CNY');
  const [inputValue, setInputValue] = useState<string>('1');
  const [outputValue, setOutputValue] = useState<string>('');
  const [lastUpdate, setLastUpdate] = useState<string>('');

  const fetchRates = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD');
      const data = await response.json();
      if (data && data.rates) {
        setRates(data.rates);
        setLastUpdate(new Date(data.time_last_update_unix * 1000).toLocaleString('zh-CN'));
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError('无法获取最新汇率，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  useEffect(() => {
    if (!loading && Object.keys(rates).length > 0) {
      const numValue = parseFloat(inputValue);
      if (isNaN(numValue)) {
        setOutputValue('');
        return;
      }

      // Convert to USD first (since API base is USD)
      const inUSD = numValue / rates[fromCurrency];
      // Convert USD to target currency
      const result = inUSD * rates[toCurrency];
      
      setOutputValue(result.toFixed(4));
    }
  }, [inputValue, fromCurrency, toCurrency, rates, loading]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setInputValue(outputValue);
  };

  const currencies = Object.keys(rates);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate('/conversion-tools')} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">货币转换</h1>
        </div>
        <button
          onClick={fetchRates}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>更新汇率</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        {loading && Object.keys(rates).length === 0 ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-6 items-center">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">从</label>
                  <select
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                    className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {currencies.map(currency => (
                      <option key={currency} value={currency}>{currency}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full px-4 py-3 text-lg border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="输入金额"
                />
              </div>

              <div className="flex justify-center pt-6 md:pt-0">
                <button
                  onClick={handleSwap}
                  className="p-3 bg-zinc-100 text-zinc-600 rounded-full hover:bg-zinc-200 transition-colors"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">至</label>
                  <select
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                    className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {currencies.map(currency => (
                      <option key={currency} value={currency}>{currency}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  readOnly
                  value={outputValue}
                  className="w-full px-4 py-3 text-lg bg-zinc-50 border border-zinc-300 rounded-lg focus:outline-none"
                  placeholder="结果"
                />
              </div>
            </div>
            {lastUpdate && (
              <p className="text-xs text-zinc-500 mt-6 text-center">
                汇率最后更新时间: {lastUpdate}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default CurrencyConverterPage;
