import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRightLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UNIT_CATEGORIES: Record<string, { [key: string]: number }> = {
  '长度': {
    '米 (m)': 1,
    '千米 (km)': 1000,
    '厘米 (cm)': 0.01,
    '毫米 (mm)': 0.001,
    '英里 (mi)': 1609.34,
    '码 (yd)': 0.9144,
    '英尺 (ft)': 0.3048,
    '英寸 (in)': 0.0254
  },
  '面积': {
    '平方米 (m²)': 1,
    '平方千米 (km²)': 1000000,
    '公顷 (ha)': 10000,
    '英亩 (ac)': 4046.86,
    '平方英里 (mi²)': 2589988.11,
    '平方英尺 (ft²)': 0.092903
  },
  '重量': {
    '千克 (kg)': 1,
    '克 (g)': 0.001,
    '毫克 (mg)': 0.000001,
    '吨 (t)': 1000,
    '磅 (lb)': 0.453592,
    '盎司 (oz)': 0.0283495
  },
  '体积': {
    '升 (L)': 1,
    '毫升 (mL)': 0.001,
    '立方米 (m³)': 1000,
    '加仑 (gal)': 3.78541,
    '夸脱 (qt)': 0.946353,
    '品脱 (pt)': 0.473176
  }
};

const UnitConverterPage: React.FC = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState<string>('长度');
  const [fromUnit, setFromUnit] = useState<string>('米 (m)');
  const [toUnit, setToUnit] = useState<string>('千米 (km)');
  const [inputValue, setInputValue] = useState<string>('1');
  const [outputValue, setOutputValue] = useState<string>('');

  useEffect(() => {
    const units = Object.keys(UNIT_CATEGORIES[category]);
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
  }, [category]);

  useEffect(() => {
    const numValue = parseFloat(inputValue);
    if (isNaN(numValue)) {
      setOutputValue('');
      return;
    }

    const rates = UNIT_CATEGORIES[category];
    if (rates[fromUnit] && rates[toUnit]) {
      // Convert from source unit to base unit, then from base unit to target unit
      const baseValue = numValue * rates[fromUnit];
      const result = baseValue / rates[toUnit];
      
      // Format to avoid floating point precision issues
      setOutputValue(Number(result.toPrecision(10)).toString());
    }
  }, [inputValue, fromUnit, toUnit, category]);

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
        <h1 className="text-2xl font-bold">单位转换</h1>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-zinc-200">
        <div className="mb-6">
          <label className="block text-sm font-medium text-zinc-700 mb-2">选择类别</label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(UNIT_CATEGORIES).map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  category === cat ? 'bg-blue-600 text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-6 items-center">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">从</label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.keys(UNIT_CATEGORIES[category]).map(unit => (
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
                {Object.keys(UNIT_CATEGORIES[category]).map(unit => (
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

export default UnitConverterPage;
