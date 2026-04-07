import React, { useState } from 'react';
import { Calculator, RefreshCw } from 'lucide-react';

const LoanCalculatorPage: React.FC = () => {
  const [amount, setAmount] = useState<string>('1000000');
  const [rate, setRate] = useState<string>('4.9');
  const [years, setYears] = useState<string>('30');
  const [type, setType] = useState<'equal-principal-interest' | 'equal-principal'>('equal-principal-interest');
  
  const [result, setResult] = useState<{
    monthlyPayment: number;
    totalInterest: number;
    totalPayment: number;
    monthlyDecrease?: number; // for equal principal
  } | null>(null);

  const calculate = () => {
    const p = parseFloat(amount);
    const r = parseFloat(rate) / 100 / 12; // monthly rate
    const m = parseInt(years) * 12; // total months

    if (p > 0 && r > 0 && m > 0) {
      if (type === 'equal-principal-interest') {
        // 等额本息
        const monthly = (p * r * Math.pow(1 + r, m)) / (Math.pow(1 + r, m) - 1);
        const total = monthly * m;
        const interest = total - p;
        setResult({
          monthlyPayment: monthly,
          totalInterest: interest,
          totalPayment: total
        });
      } else {
        // 等额本金
        const principalMonthly = p / m;
        const firstMonthInterest = p * r;
        const firstMonthPayment = principalMonthly + firstMonthInterest;
        const monthlyDecrease = principalMonthly * r;
        
        // Total interest = (months + 1) * p * r / 2
        const totalInterest = ((m + 1) * p * r) / 2;
        const totalPayment = p + totalInterest;

        setResult({
          monthlyPayment: firstMonthPayment,
          monthlyDecrease: monthlyDecrease,
          totalInterest: totalInterest,
          totalPayment: totalPayment
        });
      }
    }
  };

  const reset = () => {
    setAmount('');
    setRate('');
    setYears('');
    setResult(null);
  };

  const formatMoney = (num: number) => {
    return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(num);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Calculator className="w-8 h-8 text-blue-600" />
          房贷/贷款计算器
        </h1>
        <p className="text-gray-600">
          支持等额本息和等额本金两种还款方式的贷款计算。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">还款方式</label>
              <div className="flex bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setType('equal-principal-interest')}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${type === 'equal-principal-interest' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-200'}`}
                >
                  等额本息
                </button>
                <button
                  onClick={() => setType('equal-principal')}
                  className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${type === 'equal-principal' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-200'}`}
                >
                  等额本金
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">贷款金额 (元)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="例如: 1000000"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">年利率 (%)</label>
              <input
                type="number"
                step="0.01"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                placeholder="例如: 4.9"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">贷款年限 (年)</label>
              <input
                type="number"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                placeholder="例如: 30"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={calculate}
                disabled={!amount || !rate || !years}
                className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300 font-medium"
              >
                开始计算
              </button>
              <button
                onClick={reset}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                title="重置"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-6 border-b pb-2">计算结果</h3>
            
            {result ? (
              <div className="space-y-6">
                <div>
                  <div className="text-sm text-gray-500 mb-1">
                    {type === 'equal-principal-interest' ? '每月还款 (元)' : '首月还款 (元)'}
                  </div>
                  <div className="text-3xl font-bold text-blue-600">
                    {formatMoney(result.monthlyPayment)}
                  </div>
                  {type === 'equal-principal' && result.monthlyDecrease && (
                    <div className="text-sm text-gray-500 mt-1">
                      每月递减: {formatMoney(result.monthlyDecrease)}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">贷款总额</div>
                    <div className="font-semibold text-gray-800">{formatMoney(parseFloat(amount))}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">支付利息</div>
                    <div className="font-semibold text-orange-600">{formatMoney(result.totalInterest)}</div>
                  </div>
                  <div className="col-span-2 pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-500 mb-1">还款总额 (本金+利息)</div>
                    <div className="font-semibold text-gray-800 text-xl">{formatMoney(result.totalPayment)}</div>
                  </div>
                </div>

                <div className="mt-4 text-xs text-gray-500 bg-blue-50 p-3 rounded text-blue-800">
                  {type === 'equal-principal-interest' 
                    ? '等额本息：每月还款额固定，其中本金逐月递增，利息逐月递减。'
                    : '等额本金：每月还款的本金固定，利息逐月递减，因此每月总还款额逐月递减。'}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 py-12">
                <Calculator className="w-12 h-12 mb-4 opacity-50" />
                <p>请在左侧输入数据并点击计算</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanCalculatorPage;
