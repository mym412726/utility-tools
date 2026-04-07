import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Globe, MapPin } from 'lucide-react';

const CurrentTimeDisplayPage = () => {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [selectedCity, setSelectedCity] = useState('北京');
  const [userLocation, setUserLocation] = useState<{city: string, country: string} | null>(null);

  const cities = [
    { name: '北京', timezone: 'Asia/Shanghai', country: '中国' },
    { name: '上海', timezone: 'Asia/Shanghai', country: '中国' },
    { name: '广州', timezone: 'Asia/Shanghai', country: '中国' },
    { name: '深圳', timezone: 'Asia/Shanghai', country: '中国' },
    { name: '东京', timezone: 'Asia/Tokyo', country: '日本' },
    { name: '大阪', timezone: 'Asia/Tokyo', country: '日本' },
    { name: '首尔', timezone: 'Asia/Seoul', country: '韩国' },
    { name: '新加坡', timezone: 'Asia/Singapore', country: '新加坡' },
    { name: '香港', timezone: 'Asia/Hong_Kong', country: '中国香港' },
    { name: '台北', timezone: 'Asia/Taipei', country: '中国台湾' },
    { name: '纽约', timezone: 'America/New_York', country: '美国' },
    { name: '洛杉矶', timezone: 'America/Los_Angeles', country: '美国' },
    { name: '芝加哥', timezone: 'America/Chicago', country: '美国' },
    { name: '伦敦', timezone: 'Europe/London', country: '英国' },
    { name: '巴黎', timezone: 'Europe/Paris', country: '法国' },
    { name: '柏林', timezone: 'Europe/Berlin', country: '德国' },
    { name: '罗马', timezone: 'Europe/Rome', country: '意大利' },
    { name: '悉尼', timezone: 'Australia/Sydney', country: '澳大利亚' },
    { name: '墨尔本', timezone: 'Australia/Melbourne', country: '澳大利亚' },
    { name: '迪拜', timezone: 'Asia/Dubai', country: '阿联酋' },
  ];

  const getCurrentCityTime = (timezone: string) => {
    try {
      return new Date().toLocaleString('zh-CN', {
        timeZone: timezone,
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } catch (error) {
      return '时间获取失败';
    }
  };

  const getCurrentCityDate = (timezone: string) => {
    try {
      return new Date().toLocaleDateString('zh-CN', {
        timeZone: timezone,
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
      });
    } catch (error) {
      return '日期获取失败';
    }
  };

  const getCurrentCityTimeOnly = (timezone: string) => {
    try {
      return new Date().toLocaleTimeString('zh-CN', {
        timeZone: timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } catch (error) {
      return '时间获取失败';
    }
  };

  const getUserLocation = async () => {
    if (!navigator.geolocation) {
      return;
    }

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      // 这里可以调用地理编码 API 获取城市名称
      // 为了演示，我们使用简单的时区推断
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      
      // 简单的时区到城市映射
      const timezoneCityMap: Record<string, string> = {
        'Asia/Shanghai': '北京',
        'Asia/Tokyo': '东京',
        'America/New_York': '纽约',
        'America/Los_Angeles': '洛杉矶',
        'Europe/London': '伦敦',
        'Europe/Paris': '巴黎',
        'Australia/Sydney': '悉尼',
      };

      const cityName = timezoneCityMap[timezone] || '未知城市';
      
      setUserLocation({
        city: cityName,
        country: '自动检测'
      });
      
      // 如果检测到的城市在列表中，自动选中
      const foundCity = cities.find(city => city.name === cityName);
      if (foundCity) {
        setSelectedCity(cityName);
      }
    } catch (error) {
      console.log('无法获取位置信息');
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    getUserLocation();
  }, []);

  const selectedCityData = cities.find(city => city.name === selectedCity);
  const currentCityTime = selectedCityData ? getCurrentCityTime(selectedCityData.timezone) : '';
  const currentCityDate = selectedCityData ? getCurrentCityDate(selectedCityData.timezone) : '';
  const currentCityTimeOnly = selectedCityData ? getCurrentCityTimeOnly(selectedCityData.timezone) : '';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <Clock className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">当前时间显示</h1>
          <p className="text-gray-600">显示全球各城市当前时间</p>
        </div>
      </div>

      {/* Main Time Display */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white text-center">
        <div className="mb-4">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <MapPin className="w-5 h-5" />
            <h2 className="text-2xl font-semibold">{selectedCity}</h2>
            {selectedCityData && (
              <span className="text-blue-100 text-sm">({selectedCityData.country})</span>
            )}
          </div>
        </div>
        
        <div className="text-6xl font-mono font-bold mb-4">
          {currentCityTimeOnly}
        </div>
        
        <div className="text-xl">
          {currentCityDate}
        </div>
        
        {selectedCityData && (
          <div className="mt-4 text-blue-100 text-sm">
            时区: {selectedCityData.timezone}
          </div>
        )}
      </div>

      {/* City Selection */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <Globe className="w-5 h-5 mr-2" />
          选择城市
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {cities.map((city) => (
            <button
              key={city.name}
              onClick={() => setSelectedCity(city.name)}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedCity === city.name
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <div className="font-medium">{city.name}</div>
              <div className="text-xs text-gray-500 mt-1">{city.country}</div>
              <div className="text-xs text-gray-400 mt-1">
                {getCurrentCityTimeOnly(city.timezone)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* User Location */}
      {userLocation && (
        <div className="bg-green-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-green-800 mb-2 flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            您的位置
          </h3>
          <div className="text-green-700">
            <p>检测到您可能在: <span className="font-medium">{userLocation.city}</span></p>
            <p className="text-sm text-green-600 mt-1">
              {userLocation.country} • {getCurrentCityTimeOnly(Intl.DateTimeFormat().resolvedOptions().timeZone)}
            </p>
          </div>
        </div>
      )}

      {/* All Cities Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">全球时间概览</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cities.slice(0, 12).map((city) => (
            <div key={city.name} className="p-4 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium text-gray-800">{city.name}</div>
                  <div className="text-sm text-gray-500">{city.country}</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-lg font-bold text-gray-800">
                    {getCurrentCityTimeOnly(city.timezone)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {city.timezone}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Time Information */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">时间信息</h3>
        <div className="text-sm text-blue-700 space-y-2">
          <p>• 时间每秒自动更新</p>
          <p>• 支持自动检测您的位置（需授权）</p>
          <p>• 所有时间计算都在浏览器本地完成</p>
          <p>• 时区数据基于国际标准</p>
        </div>
      </div>

      {/* Back Button */}
      <div className="text-center">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <span>返回首页</span>
        </Link>
      </div>
    </div>
  );
};

export default CurrentTimeDisplayPage;