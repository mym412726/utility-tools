import React, { useState } from 'react';
import { Upload, Download, FileText, Trash2 } from 'lucide-react';
import jsPDF from 'jspdf';

interface ImageItem {
  id: string;
  url: string;
  file: File;
}

const ImageToPdfPage: React.FC = () => {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => ({
        id: Math.random().toString(36).substring(7),
        url: URL.createObjectURL(file),
        file,
      }));
      setImages((prev) => [...prev, ...newImages]);
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const generatePdf = async () => {
    if (images.length === 0) return;
    setIsGenerating(true);

    try {
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < images.length; i++) {
        const imgItem = images[i];
        if (i > 0) pdf.addPage();

        const img = new Image();
        img.src = imgItem.url;
        await new Promise((resolve) => {
          img.onload = resolve;
        });

        const imgRatio = img.width / img.height;
        const pdfRatio = pdfWidth / pdfHeight;

        let renderWidth = pdfWidth;
        let renderHeight = pdfHeight;

        if (imgRatio > pdfRatio) {
          renderHeight = pdfWidth / imgRatio;
        } else {
          renderWidth = pdfHeight * imgRatio;
        }

        const x = (pdfWidth - renderWidth) / 2;
        const y = (pdfHeight - renderHeight) / 2;

        pdf.addImage(img, 'JPEG', x, y, renderWidth, renderHeight);
      }

      pdf.save(`images-to-pdf-${Date.now()}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF', error);
      alert('生成 PDF 失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <FileText className="w-8 h-8 text-blue-600" />
          图片转 PDF
        </h1>
        <p className="text-gray-600">
          将多张图片合并并转换为一个 PDF 文件。纯本地处理，保护隐私。
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors mb-6">
          <Upload className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-gray-600 mb-4">点击或拖拽上传图片 (支持多选)</p>
          <label className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
            选择图片
            <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
          </label>
        </div>

        {images.length > 0 && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4 border-b pb-4">
              <h3 className="font-semibold text-gray-800">
                已选图片 ({images.length} 张)
              </h3>
              <button
                onClick={generatePdf}
                disabled={isGenerating}
                className={`px-6 py-2 flex items-center gap-2 text-white rounded-lg transition-colors
                  ${isGenerating ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
              >
                <Download className="w-5 h-5" />
                {isGenerating ? '生成中...' : '生成 PDF'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {images.map((img, index) => (
                <div key={img.id} className="relative group rounded-lg overflow-hidden border border-gray-200 aspect-square bg-gray-50">
                  <img src={img.url} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => removeImage(img.id)}
                      className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                    {index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageToPdfPage;
