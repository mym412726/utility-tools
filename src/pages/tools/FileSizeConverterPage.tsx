import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRightLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UNITS: Record<string, number> = {
  'Bit (b)': 1,
  'Byte (B)': 8,
  'Kilobyte (KB)': 8 * 1024,
  'Megabyte (MB)': 8 * Math.pow(1024, 2),
  'Gigabyte (GB)': 8 * Math.pow(1024, 3),
  'Terabyte (TB)': 8 * Math.pow(1024, 4),
  'Petabyte (PB)': 8 * Math.pow(1024, 5)
};

const FileSizeConverterPage: React.FC = () => {
  const navigate = useNavigate();
  const [fromUnit, setFromUnit] = useState<string>('Megabyte (MB)');
  const [toUnit, setToUnit] = useState<string>('Gigabyte (GB)');
  const [inputValue, setInputValue] = useState<string>('1024');
  const [outputValue, setOutputValue] = useState<string>('');

  useEffect(() => {
    const numValue = parseFloat(inputValue);
    if (isNaN(numValue)) {
      setOutputValue('');
      return;
    }

    // Convert from source unit to Bit, then from Bit to target unit
    const baseValueInBits = numValue * UNITS[fromUnit];
    const result = baseValueInBits / UNITS[toUnit];
    
    // Format nicely
    setOutputValue(Number(result.toPrecision(10)).toString());
  }, [inputValue, fromUnit, toUnit]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    setInputValue(outputValue);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <button onClick={() => navigate('/conversion-tools')} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold">文件大小转换</h1>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-6 items-center">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">从</label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.keys(UNITS).map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full px-4 py-3 text-lg border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="输入数值"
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
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.keys(UNITS).map(unit => (
                  <option key={unit} value={unit}>{unit}</option>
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
      </div>
    </div>
  );
};

export default FileSizeConverterPage;
