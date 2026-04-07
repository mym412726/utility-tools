export interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
}

export const defaultSEO: SEOConfig = {
  title: '全能在线工具箱 - 免费实用工具集合',
  description: '免费、无需登录的在线工具箱，提供时间转换、生成器、网络测试、图片处理、文本处理和各类转换工具。完全在浏览器本地运行，保护您的隐私。',
  keywords: '在线工具,免费工具,开发者工具,时间转换,图片压缩,JSON格式化,单位转换,随机生成器',
};

// Define specific SEO data for routes
export const routeSEO: Record<string, Partial<SEOConfig>> = {
  '/': {
    title: '全能在线工具箱 - 免费、快速、安全的本地处理工具集',
  },
  // Time Tools
  '/tools/time-tools': { title: '时间工具集合 - 世界时钟与计时器' },
  '/tools/world-clock': { title: '世界时钟 - 查看全球各地当前时间', keywords: '世界时钟,时区,全球时间,当前时间' },
  '/tools/timezone-converter': { title: '时区转换器 - 全球时区换算', keywords: '时区转换,跨国会议时间,时差计算' },
  '/tools/timestamp-converter': { title: '时间戳转换 - Unix时间戳互转', keywords: '时间戳转换,Unix时间戳,时间戳格式化' },
  '/tools/countdown-timer': { title: '倒计时器 - 在线倒数计时工具', keywords: '倒计时,计时器,在线倒数' },
  '/tools/stopwatch': { title: '在线秒表 - 毫秒级精确秒表', keywords: '秒表,在线秒表,计时工具' },
  '/tools/date-calculator': { title: '日期计算器 - 日期加减推算', keywords: '日期计算,推算日期,天数计算' },
  '/tools/working-day-calculator': { title: '工作日计算器 - 工作日和自然日转换', keywords: '工作日计算,自然日计算,请假计算' },
  '/tools/age-calculator': { title: '年龄计算器 - 精确计算年龄与生存天数', keywords: '年龄计算,周岁计算,活了多少天' },
  '/tools/time-difference-calculator': { title: '时间差计算器 - 两个日期的间隔时间', keywords: '时间差计算,时间间隔,相差多少天' },
  '/tools/current-time-display': { title: '当前时间全屏显示 - 大字版时钟', keywords: '当前时间,全屏时钟,大字时间' },

  // Generator Tools
  '/tools/generator-tools': { title: '生成器工具集合 - 密码、数据、二维码生成' },
  '/tools/qrcode': { title: '二维码生成器 - 在线制作二维码', keywords: '二维码生成,QR码制作,网址转二维码' },
  '/tools/barcode': { title: '条形码生成器 - 在线制作条码', keywords: '条形码生成,一维码制作,商品条码' },
  '/tools/uuid-generator': { title: 'UUID生成器 - 批量生成唯一标识符', keywords: 'UUID生成,GUID生成,唯一标识' },
  '/tools/password-generator': { title: '随机密码生成器 - 安全强密码生成', keywords: '密码生成,随机密码,强密码' },
  '/tools/random-number-generator': { title: '随机数生成器 - 指定范围的随机数字', keywords: '随机数生成,随机数字,抽奖数字' },
  '/tools/random-color-generator': { title: '随机颜色生成器 - 随机生成十六进制颜色', keywords: '随机颜色,配色生成,HEX颜色' },
  '/tools/lorem-ipsum-generator': { title: '乱数假文生成器 - Lorem Ipsum排版占位', keywords: '乱数假文,Lorem Ipsum,排版占位符' },
  '/tools/fake-data-generator': { title: '测试假数据生成器 - 姓名/地址/邮箱生成', keywords: '假数据生成,测试数据,随机人名' },
  '/tools/hash-generator': { title: '哈希生成器 - MD5/SHA加密计算', keywords: 'MD5计算,SHA加密,哈希生成' },
  '/tools/token-generator': { title: 'Token令牌生成器 - 随机安全Token', keywords: 'Token生成,随机字符串,安全令牌' },

  // Network Tools
  '/tools/network-tools': { title: '网络工具集合 - DNS、IP、Ping测试' },
  '/tools/ip-lookup': { title: 'IP地址查询 - 本机IP及地理位置定位', keywords: 'IP查询,我的IP,IP地址定位' },
  '/tools/dns-lookup': { title: 'DNS查询 - 域名A/CNAME/MX记录解析', keywords: 'DNS查询,域名解析,DNS记录' },
  '/tools/whois': { title: 'Whois查询 - 域名注册信息查询', keywords: 'Whois查询,域名信息,域名注册查询' },
  '/tools/user-agent': { title: 'User-Agent解析 - 浏览器及设备信息', keywords: 'User-Agent解析,浏览器指纹,设备信息' },
  '/tools/http-headers': { title: 'HTTP Headers查看器 - 抓取网页响应头', keywords: 'HTTP头,Header查看,请求头分析' },
  '/tools/ping': { title: 'Ping测试工具 - 网站连通性测试', keywords: 'Ping测试,网站连通性,域名测速' },
  '/tools/screenshot': { title: '网页全屏截图 - 在线生成网页截图', keywords: '网页截图,网站缩略图,全屏截图' },
  '/tools/meta-tags': { title: 'Meta标签检测 - 网页SEO信息提取', keywords: 'Meta标签,SEO检测,网页描述抓取' },
  '/tools/page-speed': { title: '网页速度测试 - 移动/PC端性能评分', keywords: '网页测速,PageSpeed,性能评分' },
  '/tools/url-analyzer': { title: 'URL解析器 - 解析网址参数与结构', keywords: 'URL解析,网址分析,URL参数提取' },

  // Image Tools
  '/image-tools': { title: '图片工具集合 - 格式转换、压缩、裁剪' },
  '/tools/image-converter': { title: '图片格式转换 - JPG/PNG/WEBP等互转', keywords: '图片转换,JPG转PNG,WEBP转换' },
  '/tools/image-compressor': { title: '图片压缩 - 在线减小图片体积', keywords: '图片压缩,在线压缩,无损压缩' },
  '/tools/image-cropper': { title: '图片裁剪 - 自由裁剪图片尺寸', keywords: '图片裁剪,照片裁剪,在线裁剪' },
  '/tools/image-resizer': { title: '图片尺寸调整 - 缩放图片长宽', keywords: '修改图片尺寸,图片缩放,调整分辨率' },
  '/tools/image-to-base64': { title: '图片转Base64 - 图片编码工具', keywords: '图片转Base64,Base64编码,图片转代码' },
  '/tools/base64-to-image': { title: 'Base64转图片 - 解码Base64为图像', keywords: 'Base64转图片,Base64解码,还原图片' },
  '/tools/image-watermark': { title: '图片加水印 - 在线给图片添加文字水印', keywords: '图片加水印,在线加水印,防盗图' },
  '/tools/image-rotator': { title: '图片旋转 - 按角度旋转照片', keywords: '图片旋转,在线翻转图片,照片旋转' },
  '/tools/image-flipper': { title: '图片翻转 - 水平或垂直镜像翻转', keywords: '图片镜像,水平翻转,垂直翻转' },
  '/tools/image-to-pdf': { title: '图片转PDF - 多图合并为PDF文档', keywords: '图片转PDF,合并PDF,多图合成' },

  // Text Tools
  '/text-tools': { title: '文本工具集合 - 排版、转换、统计' },
  '/tools/pinyin-converter': { title: '汉字转拼音 - 汉字注音工具', keywords: '汉字转拼音,拼音转换,加拼音' },
  '/tools/traditional-simplified-converter': { title: '简繁转换 - 简体繁体中文互相转换', keywords: '简繁转换,繁体字转换,简体转繁体' },
  '/tools/case-converter': { title: '大小写转换 - 英文字母大小写一键转换', keywords: '大小写转换,转大写,转小写' },
  '/tools/word-counter': { title: '字数统计 - 统计中英文字符数', keywords: '字数统计,字符统计,字数计算' },
  '/tools/text-sorter': { title: '文本排序 - 列表字母/长度排序去重', keywords: '文本排序,列表排序,去除重复行' },
  '/tools/json-formatter': { title: 'JSON格式化 - JSON代码美化校验', keywords: 'JSON格式化,JSON美化,JSON校验' },
  '/tools/url-encoder-decoder': { title: 'URL编码/解码 - URL地址安全转码', keywords: 'URL编码,URL解码,UrlEncode' },
  '/tools/base64': { title: 'Base64编码/解码 - 字符串Base64互转', keywords: 'Base64编码,Base64解码,字符串转码' },
  '/tools/text-cleaner': { title: '文本清洗 - 移除多余空格空行', keywords: '文本清洗,去除空格,格式化文本' },
  '/tools/markdown-previewer': { title: 'Markdown预览器 - 在线Markdown编辑器', keywords: 'Markdown编辑器,MD预览,在线Markdown' },

  // Utility Tools
  '/utility-tools': { title: '实用工具集合 - 计算器、记事本、决策工具' },
  '/tools/online-notepad': { title: '在线记事本 - 浏览器本地存储备忘录', keywords: '在线记事本,网页记事本,云便签' },
  '/tools/todo-list': { title: '待办事项 - 极简任务清单', keywords: '待办事项,任务清单,TodoList' },
  '/tools/calculator': { title: '在线计算器 - 基础与科学计算', keywords: '在线计算器,科学计算器,算数工具' },
  '/tools/bmi-calculator': { title: 'BMI计算器 - 身体质量指数评估', keywords: 'BMI计算,体质指数,标准体重' },
  '/tools/loan-calculator': { title: '贷款计算器 - 房贷/车贷分期明细计算', keywords: '贷款计算,房贷计算,车贷分期' },
  '/tools/password-strength-checker': { title: '密码强度检测 - 评估密码破解难度', keywords: '密码强度,安全检测,密码安全性' },
  '/tools/random-decision-tool': { title: '随机决策工具 - 帮你做决定', keywords: '随机决策,帮我做决定,选择困难症' },
  '/tools/draw-lots-tool': { title: '抽签工具 - 随机抽取名单', keywords: '抽签工具,随机抽签,抽奖工具' },
  '/tools/daily-time-card': { title: '每日时间卡片 - 24小时规划记录', keywords: '时间规划,时间卡片,日程安排' },
  '/tools/quick-notes': { title: '快速笔记 - 极速本地便签', keywords: '快速笔记,随手记,网页笔记' },

  // Conversion Tools
  '/conversion-tools': { title: '转换工具集合 - 单位、格式互相转换' },
  '/tools/color-converter': { title: '颜色转换器 - HEX/RGB/HSL互转', keywords: '颜色转换,HEX转RGB,色值计算' },
  '/tools/unit-converter': { title: '单位转换 - 长度/面积/重量换算', keywords: '单位转换,度量衡换算,公制英制' },
  '/tools/temperature-converter': { title: '温度转换 - 摄氏度与华氏度互转', keywords: '温度转换,摄氏度转换,华氏度计算' },
  '/tools/currency-converter': { title: '货币转换 - 实时全球汇率换算', keywords: '货币转换,汇率换算,实时汇率' },
  '/tools/file-size-converter': { title: '文件大小转换 - KB/MB/GB/TB换算', keywords: '文件大小计算,字节换算,GB转MB' },
  '/tools/json-to-csv': { title: 'JSON转CSV - JSON对象转表格数据', keywords: 'JSON转CSV,数据格式转换' },
  '/tools/csv-to-json': { title: 'CSV转JSON - 表格数据解析为JSON', keywords: 'CSV转JSON,解析CSV,数据互转' },
  '/tools/xml-to-json': { title: 'XML转JSON - XML代码解析为JSON对象', keywords: 'XML转JSON,解析XML,代码转换' },
  '/tools/markdown-to-html': { title: 'Markdown转HTML - MD文档转网页代码', keywords: 'Markdown转HTML,渲染MD,生成HTML' },
  '/tools/html-to-markdown': { title: 'HTML转Markdown - 网页提取为MD文本', keywords: 'HTML转Markdown,提取MD,富文本转MD' },
};
