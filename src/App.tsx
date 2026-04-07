import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import TimeToolsPage from './pages/TimeToolsPage';
import WorldClockPage from './pages/tools/WorldClockPage';
import TimeZoneConverterPage from './pages/tools/TimeZoneConverterPage';
import TimestampConverterPage from './pages/tools/TimestampConverterPage';
import CountdownTimerPage from './pages/tools/CountdownTimerPage';
import StopwatchPage from './pages/tools/StopwatchPage';
import DateCalculatorPage from './pages/tools/DateCalculatorPage';
import WorkingDayCalculatorPage from './pages/tools/WorkingDayCalculatorPage';
import AgeCalculatorPage from './pages/tools/AgeCalculatorPage';
import TimeDifferenceCalculatorPage from './pages/tools/TimeDifferenceCalculatorPage';
import CurrentTimeDisplayPage from './pages/tools/CurrentTimeDisplayPage';
import QRCodePage from './pages/tools/QRCodePage';
import BarcodePage from './pages/tools/BarcodePage';
import ImageConverterPage from './pages/tools/ImageConverterPage';
import ImageCompressorPage from './pages/tools/ImageCompressorPage';
import PinyinConverterPage from './pages/tools/PinyinConverterPage';
import JSONFormatterPage from './pages/tools/JSONFormatterPage';
import Base64Page from './pages/tools/Base64Page';
import PasswordGeneratorPage from './pages/tools/PasswordGeneratorPage';
import ColorConverterPage from './pages/tools/ColorConverterPage';

// Generation Tools
import GeneratorToolsPage from './pages/GeneratorToolsPage';
import UUIDGeneratorPage from './pages/tools/UUIDGeneratorPage';
import RandomNumberGeneratorPage from './pages/tools/RandomNumberGeneratorPage';
import RandomColorGeneratorPage from './pages/tools/RandomColorGeneratorPage';
import LoremIpsumGeneratorPage from './pages/tools/LoremIpsumGeneratorPage';
import FakeDataGeneratorPage from './pages/tools/FakeDataGeneratorPage';
import HashGeneratorPage from './pages/tools/HashGeneratorPage';
import TokenGeneratorPage from './pages/tools/TokenGeneratorPage';

// Network Tools
import NetworkToolsPage from './pages/NetworkToolsPage';
import IPLookupPage from './pages/tools/IPLookupPage';
import DNSLookupPage from './pages/tools/DNSLookupPage';
import WhoisLookupPage from './pages/tools/WhoisLookupPage';
import UserAgentParserPage from './pages/tools/UserAgentParserPage';
import HTTPHeadersViewerPage from './pages/tools/HTTPHeadersViewerPage';
import PingToolPage from './pages/tools/PingToolPage';
import WebsiteScreenshotPage from './pages/tools/WebsiteScreenshotPage';
import MetaTagsCheckerPage from './pages/tools/MetaTagsCheckerPage';
import PageSpeedPage from './pages/tools/PageSpeedPage';
import UrlAnalyzerPage from './pages/tools/UrlAnalyzerPage';

// Image Tools
import ImageToolsPage from './pages/ImageToolsPage';
import ImageCropperPage from './pages/tools/ImageCropperPage';
import ImageResizerPage from './pages/tools/ImageResizerPage';
import ImageToBase64Page from './pages/tools/ImageToBase64Page';
import Base64ToImagePage from './pages/tools/Base64ToImagePage';
import ImageWatermarkPage from './pages/tools/ImageWatermarkPage';
import ImageRotatorPage from './pages/tools/ImageRotatorPage';
import ImageFlipperPage from './pages/tools/ImageFlipperPage';
import ImageToPdfPage from './pages/tools/ImageToPdfPage';

// Text Tools
import TextToolsPage from './pages/TextToolsPage';
import TraditionalSimplifiedConverterPage from './pages/tools/TraditionalSimplifiedConverterPage';
import CaseConverterPage from './pages/tools/CaseConverterPage';
import WordCounterPage from './pages/tools/WordCounterPage';
import TextSorterPage from './pages/tools/TextSorterPage';
import URLEncoderDecoderPage from './pages/tools/URLEncoderDecoderPage';
import TextCleanerPage from './pages/tools/TextCleanerPage';
import MarkdownPreviewerPage from './pages/tools/MarkdownPreviewerPage';

// Utility Tools
import UtilityToolsPage from './pages/UtilityToolsPage';
import OnlineNotepadPage from './pages/tools/OnlineNotepadPage';
import TodoListPage from './pages/tools/TodoListPage';
import CalculatorPage from './pages/tools/CalculatorPage';
import BMICalculatorPage from './pages/tools/BMICalculatorPage';
import LoanCalculatorPage from './pages/tools/LoanCalculatorPage';
import PasswordStrengthCheckerPage from './pages/tools/PasswordStrengthCheckerPage';
import RandomDecisionToolPage from './pages/tools/RandomDecisionToolPage';
import DrawLotsToolPage from './pages/tools/DrawLotsToolPage';
import DailyTimeCardPage from './pages/tools/DailyTimeCardPage';
import QuickNotesPage from './pages/tools/QuickNotesPage';

// Conversion Tools
import ConversionToolsPage from './pages/ConversionToolsPage';
import UnitConverterPage from './pages/tools/UnitConverterPage';
import TemperatureConverterPage from './pages/tools/TemperatureConverterPage';
import CurrencyConverterPage from './pages/tools/CurrencyConverterPage';
import FileSizeConverterPage from './pages/tools/FileSizeConverterPage';
import JsonToCsvPage from './pages/tools/JsonToCsvPage';
import CsvToJsonPage from './pages/tools/CsvToJsonPage';
import XmlToJsonPage from './pages/tools/XmlToJsonPage';
import MarkdownToHtmlPage from './pages/tools/MarkdownToHtmlPage';
import HtmlToMarkdownPage from './pages/tools/HtmlToMarkdownPage';

import { HelmetProvider } from 'react-helmet-async';
import SEO from './components/SEO';
import { routeSEO } from './config/seo';
import { useLocation } from 'react-router-dom';

// Wrapper component to inject SEO metadata based on current route
const RouteWrapper: React.FC<{ children: React.ReactNode; path: string }> = ({ children, path }) => {
  const seoData = routeSEO[path];
  return (
    <>
      <SEO title={seoData?.title} description={seoData?.description} keywords={seoData?.keywords} />
      {children}
    </>
  );
};

function App() {
  return (
    <HelmetProvider>
      <Router basename="/utility-tools">
        <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<RouteWrapper path="/"><HomePage /></RouteWrapper>} />
            
            {/* Time Tools */}
            <Route path="/tools/time-tools" element={<RouteWrapper path="/tools/time-tools"><TimeToolsPage /></RouteWrapper>} />
            <Route path="/tools/world-clock" element={<RouteWrapper path="/tools/world-clock"><WorldClockPage /></RouteWrapper>} />
            <Route path="/tools/timezone-converter" element={<RouteWrapper path="/tools/timezone-converter"><TimeZoneConverterPage /></RouteWrapper>} />
            <Route path="/tools/timestamp-converter" element={<RouteWrapper path="/tools/timestamp-converter"><TimestampConverterPage /></RouteWrapper>} />
            <Route path="/tools/countdown-timer" element={<RouteWrapper path="/tools/countdown-timer"><CountdownTimerPage /></RouteWrapper>} />
            <Route path="/tools/stopwatch" element={<RouteWrapper path="/tools/stopwatch"><StopwatchPage /></RouteWrapper>} />
            <Route path="/tools/date-calculator" element={<RouteWrapper path="/tools/date-calculator"><DateCalculatorPage /></RouteWrapper>} />
            <Route path="/tools/working-day-calculator" element={<RouteWrapper path="/tools/working-day-calculator"><WorkingDayCalculatorPage /></RouteWrapper>} />
            <Route path="/tools/age-calculator" element={<RouteWrapper path="/tools/age-calculator"><AgeCalculatorPage /></RouteWrapper>} />
            <Route path="/tools/time-difference-calculator" element={<RouteWrapper path="/tools/time-difference-calculator"><TimeDifferenceCalculatorPage /></RouteWrapper>} />
            <Route path="/tools/current-time-display" element={<RouteWrapper path="/tools/current-time-display"><CurrentTimeDisplayPage /></RouteWrapper>} />
            
            {/* Generation Tools */}
            <Route path="/tools/generator-tools" element={<RouteWrapper path="/tools/generator-tools"><GeneratorToolsPage /></RouteWrapper>} />
            <Route path="/tools/qrcode" element={<RouteWrapper path="/tools/qrcode"><QRCodePage /></RouteWrapper>} />
            <Route path="/tools/barcode" element={<RouteWrapper path="/tools/barcode"><BarcodePage /></RouteWrapper>} />
            <Route path="/tools/uuid-generator" element={<RouteWrapper path="/tools/uuid-generator"><UUIDGeneratorPage /></RouteWrapper>} />
            <Route path="/tools/password-generator" element={<RouteWrapper path="/tools/password-generator"><PasswordGeneratorPage /></RouteWrapper>} />
            <Route path="/tools/random-number-generator" element={<RouteWrapper path="/tools/random-number-generator"><RandomNumberGeneratorPage /></RouteWrapper>} />
            <Route path="/tools/random-color-generator" element={<RouteWrapper path="/tools/random-color-generator"><RandomColorGeneratorPage /></RouteWrapper>} />
            <Route path="/tools/lorem-ipsum-generator" element={<RouteWrapper path="/tools/lorem-ipsum-generator"><LoremIpsumGeneratorPage /></RouteWrapper>} />
            <Route path="/tools/fake-data-generator" element={<RouteWrapper path="/tools/fake-data-generator"><FakeDataGeneratorPage /></RouteWrapper>} />
            <Route path="/tools/hash-generator" element={<RouteWrapper path="/tools/hash-generator"><HashGeneratorPage /></RouteWrapper>} />
            <Route path="/tools/token-generator" element={<RouteWrapper path="/tools/token-generator"><TokenGeneratorPage /></RouteWrapper>} />

            {/* Network Tools */}
            <Route path="/tools/network-tools" element={<RouteWrapper path="/tools/network-tools"><NetworkToolsPage /></RouteWrapper>} />
            <Route path="/tools/ip-lookup" element={<RouteWrapper path="/tools/ip-lookup"><IPLookupPage /></RouteWrapper>} />
            <Route path="/tools/dns-lookup" element={<RouteWrapper path="/tools/dns-lookup"><DNSLookupPage /></RouteWrapper>} />
            <Route path="/tools/whois" element={<RouteWrapper path="/tools/whois"><WhoisLookupPage /></RouteWrapper>} />
            <Route path="/tools/user-agent" element={<RouteWrapper path="/tools/user-agent"><UserAgentParserPage /></RouteWrapper>} />
            <Route path="/tools/http-headers" element={<RouteWrapper path="/tools/http-headers"><HTTPHeadersViewerPage /></RouteWrapper>} />
            <Route path="/tools/ping" element={<RouteWrapper path="/tools/ping"><PingToolPage /></RouteWrapper>} />
            <Route path="/tools/screenshot" element={<RouteWrapper path="/tools/screenshot"><WebsiteScreenshotPage /></RouteWrapper>} />
            <Route path="/tools/meta-tags" element={<RouteWrapper path="/tools/meta-tags"><MetaTagsCheckerPage /></RouteWrapper>} />
            <Route path="/tools/page-speed" element={<RouteWrapper path="/tools/page-speed"><PageSpeedPage /></RouteWrapper>} />
            <Route path="/tools/url-analyzer" element={<RouteWrapper path="/tools/url-analyzer"><UrlAnalyzerPage /></RouteWrapper>} />
            
            {/* Image Tools */}
            <Route path="/image-tools" element={<RouteWrapper path="/image-tools"><ImageToolsPage /></RouteWrapper>} />
            <Route path="/tools/image-converter" element={<RouteWrapper path="/tools/image-converter"><ImageConverterPage /></RouteWrapper>} />
            <Route path="/tools/image-compressor" element={<RouteWrapper path="/tools/image-compressor"><ImageCompressorPage /></RouteWrapper>} />
            <Route path="/tools/image-cropper" element={<RouteWrapper path="/tools/image-cropper"><ImageCropperPage /></RouteWrapper>} />
            <Route path="/tools/image-resizer" element={<RouteWrapper path="/tools/image-resizer"><ImageResizerPage /></RouteWrapper>} />
            <Route path="/tools/image-to-base64" element={<RouteWrapper path="/tools/image-to-base64"><ImageToBase64Page /></RouteWrapper>} />
            <Route path="/tools/base64-to-image" element={<RouteWrapper path="/tools/base64-to-image"><Base64ToImagePage /></RouteWrapper>} />
            <Route path="/tools/image-watermark" element={<RouteWrapper path="/tools/image-watermark"><ImageWatermarkPage /></RouteWrapper>} />
            <Route path="/tools/image-rotator" element={<RouteWrapper path="/tools/image-rotator"><ImageRotatorPage /></RouteWrapper>} />
            <Route path="/tools/image-flipper" element={<RouteWrapper path="/tools/image-flipper"><ImageFlipperPage /></RouteWrapper>} />
            <Route path="/tools/image-to-pdf" element={<RouteWrapper path="/tools/image-to-pdf"><ImageToPdfPage /></RouteWrapper>} />
            
            {/* Text Tools */}
            <Route path="/text-tools" element={<RouteWrapper path="/text-tools"><TextToolsPage /></RouteWrapper>} />
            <Route path="/tools/pinyin-converter" element={<RouteWrapper path="/tools/pinyin-converter"><PinyinConverterPage /></RouteWrapper>} />
            <Route path="/tools/traditional-simplified-converter" element={<RouteWrapper path="/tools/traditional-simplified-converter"><TraditionalSimplifiedConverterPage /></RouteWrapper>} />
            <Route path="/tools/case-converter" element={<RouteWrapper path="/tools/case-converter"><CaseConverterPage /></RouteWrapper>} />
            <Route path="/tools/word-counter" element={<RouteWrapper path="/tools/word-counter"><WordCounterPage /></RouteWrapper>} />
            <Route path="/tools/text-sorter" element={<RouteWrapper path="/tools/text-sorter"><TextSorterPage /></RouteWrapper>} />
            <Route path="/tools/json-formatter" element={<RouteWrapper path="/tools/json-formatter"><JSONFormatterPage /></RouteWrapper>} />
            <Route path="/tools/url-encoder-decoder" element={<RouteWrapper path="/tools/url-encoder-decoder"><URLEncoderDecoderPage /></RouteWrapper>} />
            <Route path="/tools/base64" element={<RouteWrapper path="/tools/base64"><Base64Page /></RouteWrapper>} />
            <Route path="/tools/text-cleaner" element={<RouteWrapper path="/tools/text-cleaner"><TextCleanerPage /></RouteWrapper>} />
            <Route path="/tools/markdown-previewer" element={<RouteWrapper path="/tools/markdown-previewer"><MarkdownPreviewerPage /></RouteWrapper>} />
            
            {/* Utility Tools */}
            <Route path="/utility-tools" element={<RouteWrapper path="/utility-tools"><UtilityToolsPage /></RouteWrapper>} />
            <Route path="/tools/online-notepad" element={<RouteWrapper path="/tools/online-notepad"><OnlineNotepadPage /></RouteWrapper>} />
            <Route path="/tools/todo-list" element={<RouteWrapper path="/tools/todo-list"><TodoListPage /></RouteWrapper>} />
            <Route path="/tools/calculator" element={<RouteWrapper path="/tools/calculator"><CalculatorPage /></RouteWrapper>} />
            <Route path="/tools/bmi-calculator" element={<RouteWrapper path="/tools/bmi-calculator"><BMICalculatorPage /></RouteWrapper>} />
            <Route path="/tools/loan-calculator" element={<RouteWrapper path="/tools/loan-calculator"><LoanCalculatorPage /></RouteWrapper>} />
            <Route path="/tools/password-strength-checker" element={<RouteWrapper path="/tools/password-strength-checker"><PasswordStrengthCheckerPage /></RouteWrapper>} />
            <Route path="/tools/random-decision-tool" element={<RouteWrapper path="/tools/random-decision-tool"><RandomDecisionToolPage /></RouteWrapper>} />
            <Route path="/tools/draw-lots-tool" element={<RouteWrapper path="/tools/draw-lots-tool"><DrawLotsToolPage /></RouteWrapper>} />
            <Route path="/tools/daily-time-card" element={<RouteWrapper path="/tools/daily-time-card"><DailyTimeCardPage /></RouteWrapper>} />
            <Route path="/tools/quick-notes" element={<RouteWrapper path="/tools/quick-notes"><QuickNotesPage /></RouteWrapper>} />
            
            {/* Conversion Tools */}
            <Route path="/conversion-tools" element={<RouteWrapper path="/conversion-tools"><ConversionToolsPage /></RouteWrapper>} />
            <Route path="/tools/color-converter" element={<RouteWrapper path="/tools/color-converter"><ColorConverterPage /></RouteWrapper>} />
            <Route path="/tools/unit-converter" element={<RouteWrapper path="/tools/unit-converter"><UnitConverterPage /></RouteWrapper>} />
            <Route path="/tools/temperature-converter" element={<RouteWrapper path="/tools/temperature-converter"><TemperatureConverterPage /></RouteWrapper>} />
            <Route path="/tools/currency-converter" element={<RouteWrapper path="/tools/currency-converter"><CurrencyConverterPage /></RouteWrapper>} />
            <Route path="/tools/file-size-converter" element={<RouteWrapper path="/tools/file-size-converter"><FileSizeConverterPage /></RouteWrapper>} />
            <Route path="/tools/json-to-csv" element={<RouteWrapper path="/tools/json-to-csv"><JsonToCsvPage /></RouteWrapper>} />
            <Route path="/tools/csv-to-json" element={<RouteWrapper path="/tools/csv-to-json"><CsvToJsonPage /></RouteWrapper>} />
            <Route path="/tools/xml-to-json" element={<RouteWrapper path="/tools/xml-to-json"><XmlToJsonPage /></RouteWrapper>} />
            <Route path="/tools/markdown-to-html" element={<RouteWrapper path="/tools/markdown-to-html"><MarkdownToHtmlPage /></RouteWrapper>} />
            <Route path="/tools/html-to-markdown" element={<RouteWrapper path="/tools/html-to-markdown"><HtmlToMarkdownPage /></RouteWrapper>} />
          </Routes>
        </main>
      </div>
    </Router>
    </HelmetProvider>
  );
}

export default App;