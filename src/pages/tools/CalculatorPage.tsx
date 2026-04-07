import React, { useState } from 'react';
import { Calculator } from 'lucide-react';

const CalculatorPage: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [hasResult, setHasResult] = useState(false);

  const handleNumber = (num: string) => {
    if (hasResult) {
      setDisplay(num);
      setHasResult(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
    setHasResult(false);
  };

  const handleEqual = () => {
    if (!equation) return;
    try {
      // Safe evaluation using Function instead of eval
      const result = new Function('return ' + equation + display)();
      const formattedResult = Number.isInteger(result) ? result.toString() : parseFloat(result.toFixed(8)).toString();
      setDisplay(formattedResult);
      setEquation('');
      setHasResult(true);
    } catch (e) {
      setDisplay('Error');
      setEquation('');
      setHasResult(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setHasResult(false);
  };

  const handleDelete = () => {
    if (hasResult) {
      handleClear();
      return;
    }
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleDot = () => {
    if (hasResult) {
      setDisplay('0.');
      setHasResult(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const buttons = [
    { label: 'C', onClick: handleClear, className: 'bg-red-100 text-red-600 hover:bg-red-200' },
    { label: 'DEL', onClick: handleDelete, className: 'bg-gray-200 text-gray-700 hover:bg-gray-300' },
    { label: '%', onClick: () => handleOperator('%'), className: 'bg-gray-200 text-gray-700 hover:bg-gray-300' },
    { label: '÷', onClick: () => handleOperator('/'), className: 'bg-blue-100 text-blue-600 hover:bg-blue-200' },
    
    { label: '7', onClick: () => handleNumber('7'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '8', onClick: () => handleNumber('8'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '9', onClick: () => handleNumber('9'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '×', onClick: () => handleOperator('*'), className: 'bg-blue-100 text-blue-600 hover:bg-blue-200' },
    
    { label: '4', onClick: () => handleNumber('4'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '5', onClick: () => handleNumber('5'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '6', onClick: () => handleNumber('6'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '-', onClick: () => handleOperator('-'), className: 'bg-blue-100 text-blue-600 hover:bg-blue-200' },
    
    { label: '1', onClick: () => handleNumber('1'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '2', onClick: () => handleNumber('2'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '3', onClick: () => handleNumber('3'), className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '+', onClick: () => handleOperator('+'), className: 'bg-blue-100 text-blue-600 hover:bg-blue-200' },
    
    { label: '0', onClick: () => handleNumber('0'), className: 'col-span-2 bg-white text-gray-800 hover:bg-gray-50' },
    { label: '.', onClick: handleDot, className: 'bg-white text-gray-800 hover:bg-gray-50' },
    { label: '=', onClick: handleEqual, className: 'bg-blue-600 text-white hover:bg-blue-700' },
  ];

  return (
    <div className="max-w-md mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <Calculator className="w-8 h-8 text-blue-600" />
          标准计算器
        </h1>
        <p className="text-gray-600">
          简单易用的在线计算器，满足日常计算需求。
        </p>
      </div>

      <div className="bg-gray-100 rounded-3xl shadow-xl border border-gray-200 p-6">
        <div className="bg-white rounded-2xl p-6 mb-6 text-right shadow-inner border border-gray-200 min-h-[120px] flex flex-col justify-end">
          <div className="text-gray-400 text-sm h-6 mb-1 tracking-wider overflow-hidden">
            {equation.replace(/\*/g, '×').replace(/\//g, '÷')}
          </div>
          <div className="text-4xl font-light text-gray-800 tracking-wider overflow-hidden truncate">
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {buttons.map((btn, index) => (
            <button
              key={index}
              onClick={btn.onClick}
              className={`p-4 text-xl font-medium rounded-2xl shadow-sm transition-all active:scale-95 border border-gray-200/50 ${btn.className}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalculatorPage;
