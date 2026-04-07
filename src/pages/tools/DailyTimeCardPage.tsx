import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Trash2, Calendar, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface TimeBlock {
  id: string;
  hour: number;
  activity: string;
  color: string;
}

const COLORS = [
  'bg-red-100 border-red-300 text-red-800',
  'bg-blue-100 border-blue-300 text-blue-800',
  'bg-green-100 border-green-300 text-green-800',
  'bg-yellow-100 border-yellow-300 text-yellow-800',
  'bg-purple-100 border-purple-300 text-purple-800',
  'bg-pink-100 border-pink-300 text-pink-800',
  'bg-indigo-100 border-indigo-300 text-indigo-800',
  'bg-teal-100 border-teal-300 text-teal-800',
];

const DailyTimeCardPage: React.FC = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [blocks, setBlocks] = useState<TimeBlock[]>(() => {
    const saved = localStorage.getItem(`timecard_${currentDate}`);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const saved = localStorage.getItem(`timecard_${currentDate}`);
    if (saved) {
      setBlocks(JSON.parse(saved));
    } else {
      setBlocks([]);
    }
  }, [currentDate]);

  useEffect(() => {
    localStorage.setItem(`timecard_${currentDate}`, JSON.stringify(blocks));
  }, [blocks, currentDate]);

  const updateBlock = (hour: number, activity: string, color: string) => {
    setBlocks(prev => {
      const existing = prev.find(b => b.hour === hour);
      if (existing) {
        if (!activity.trim()) {
          return prev.filter(b => b.hour !== hour);
        }
        return prev.map(b => b.hour === hour ? { ...b, activity, color } : b);
      }
      if (!activity.trim()) return prev;
      return [...prev, { id: Date.now().toString(), hour, activity, color }];
    });
  };

  const getBlockForHour = (hour: number) => {
    return blocks.find(b => b.hour === hour);
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/utility-tools')}
            className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">每日时间卡片</h1>
        </div>
        <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-zinc-200 shadow-sm">
          <Calendar className="w-5 h-5 text-zinc-500" />
          <input
            type="date"
            value={currentDate}
            onChange={(e) => setCurrentDate(e.target.value)}
            className="border-none focus:outline-none focus:ring-0 text-zinc-700 bg-transparent font-medium"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
          <div className="divide-y divide-zinc-100">
            {hours.slice(0, 12).map(hour => (
              <TimeSlot
                key={hour}
                hour={hour}
                block={getBlockForHour(hour)}
                onUpdate={(activity, color) => updateBlock(hour, activity, color)}
              />
            ))}
          </div>
          <div className="divide-y divide-zinc-100">
            {hours.slice(12, 24).map(hour => (
              <TimeSlot
                key={hour}
                hour={hour}
                block={getBlockForHour(hour)}
                onUpdate={(activity, color) => updateBlock(hour, activity, color)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface TimeSlotProps {
  hour: number;
  block?: TimeBlock;
  onUpdate: (activity: string, color: string) => void;
}

const TimeSlot: React.FC<TimeSlotProps> = ({ hour, block, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempActivity, setTempActivity] = useState(block?.activity || '');
  const [tempColor, setTempColor] = useState(block?.color || COLORS[0]);

  const handleSave = () => {
    onUpdate(tempActivity, tempColor);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') {
      setTempActivity(block?.activity || '');
      setIsEditing(false);
    }
  };

  return (
    <div className="group flex items-stretch h-16 hover:bg-zinc-50 transition-colors">
      <div className="w-20 flex-shrink-0 flex items-center justify-center border-r border-zinc-100 text-sm font-medium text-zinc-500">
        {hour.toString().padStart(2, '0')}:00
      </div>
      
      <div className="flex-1 p-2 relative">
        {isEditing ? (
          <div className="flex items-center space-x-2 h-full animate-in fade-in zoom-in duration-200">
            <input
              autoFocus
              type="text"
              value={tempActivity}
              onChange={(e) => setTempActivity(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleSave}
              placeholder="输入活动内容..."
              className="flex-1 h-full px-3 py-1 border border-zinc-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <div className="flex space-x-1 shrink-0">
              {COLORS.slice(0, 4).map(color => (
                <button
                  key={color}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setTempColor(color);
                  }}
                  className={`w-6 h-6 rounded-full border-2 ${color} ${tempColor === color ? 'ring-2 ring-offset-1 ring-zinc-400' : ''}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div 
            onClick={() => setIsEditing(true)}
            className={`w-full h-full rounded border flex items-center px-3 cursor-text transition-all ${
              block ? block.color : 'border-dashed border-zinc-300 hover:border-blue-400 bg-transparent text-zinc-400 hover:text-blue-500'
            }`}
          >
            {block ? (
              <span className="text-sm font-medium truncate">{block.activity}</span>
            ) : (
              <span className="text-sm opacity-0 group-hover:opacity-100 flex items-center">
                <Plus className="w-4 h-4 mr-1" /> 添加活动
              </span>
            )}
          </div>
        )}
        
        {block && !isEditing && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onUpdate('', COLORS[0]);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded opacity-0 group-hover:opacity-100 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default DailyTimeCardPage;
