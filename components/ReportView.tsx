import React from 'react';

interface ReportViewProps {
  markdown: string;
  onReset: () => void;
}

const ReportView: React.FC<ReportViewProps> = ({ markdown, onReset }) => {
  
  const handlePrint = () => {
    window.print();
  };

  const handleBooking = () => {
    // Replace with your actual booking link
    window.open('https://calendar.google.com/', '_blank');
  };

  // Simple Markdown to HTML converter for display
  const renderContent = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-bold text-terracotta-700 mt-8 mb-4 border-b border-sand-200 pb-2">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-serif font-bold text-wood-900 mt-12 mb-6 pl-4 border-l-4 border-terracotta-500">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-3xl md:text-4xl font-serif font-bold text-wood-900 mt-4 mb-10 text-center leading-tight">{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return <li key={index} className="ml-4 list-disc text-wood-800 mb-3 leading-relaxed pl-2 marker:text-terracotta-500">{line.substring(2)}</li>;
      }
      if (line.startsWith('1. ')) {
         return <li key={index} className="ml-4 list-decimal text-wood-800 mb-3 leading-relaxed pl-2 marker:text-terracotta-500 marker:font-bold">{line.substring(3)}</li>;
      }
      if (line.trim() === '') {
        return <div key={index} className="h-4"></div>;
      }
      
      // Handle bold text
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={index} className="text-wood-800 leading-relaxed mb-4 text-justify text-lg">
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} className="text-terracotta-800 font-bold bg-sand-100/50 px-1 rounded">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Action Bar */}
      <div className="flex justify-between items-center mb-8 no-print">
        <button 
          onClick={onReset}
          className="text-gray-500 hover:text-terracotta-600 font-medium flex items-center gap-2 transition-colors px-4 py-2 rounded-lg hover:bg-sand-50"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          重新開始
        </button>
        <div className="flex gap-4">
           <button 
            onClick={handlePrint}
            className="bg-white border border-sand-200 text-wood-800 px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all flex items-center gap-2 font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            下載 PDF
          </button>
        </div>
      </div>

      {/* Main Report Card */}
      <div className="bg-white p-8 md:p-16 rounded-[2rem] shadow-xl min-h-screen report-content print:shadow-none print:p-0 border border-sand-100 relative overflow-hidden">
        
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-sand-300 via-terracotta-400 to-wood-800"></div>

        <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-wood-900 prose-p:text-wood-800 prose-strong:text-terracotta-700">
           {renderContent(markdown)}
        </div>

        {/* CTA Section - The Bridge to Consultation */}
        <div className="mt-20 pt-10 border-t border-sand-200 no-print break-before-page">
          <div className="bg-sand-50 rounded-2xl p-8 md:p-10 border border-sand-200 text-center relative overflow-hidden group">
            
            {/* Background decoration */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-terracotta-100 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-sand-300 rounded-full blur-3xl opacity-30"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-serif font-bold text-wood-900 mb-4">
                這只是地圖，你需要一位嚮導
              </h3>
              <p className="text-wood-700 mb-8 max-w-2xl mx-auto leading-relaxed">
                報告可以告訴你「你是誰」，但無法陪你走過「去制約」的過程。<br/>
                你心中關於<strong>卡點</strong>與<strong>未來</strong>的疑惑，我們可以在一對一諮詢中，透過對話與能量共振來解開。
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <button 
                  onClick={handleBooking}
                  className="bg-terracotta-600 hover:bg-terracotta-700 text-white text-lg font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300 flex items-center gap-3"
                >
                  <span>📅</span>
                  預約深度解讀諮詢
                </button>
                <p className="text-sm text-terracotta-600 mt-2 md:mt-0 font-medium">
                  * 每月名額有限，建議提前預約
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
      
      <div className="mt-12 text-center text-sand-400 text-sm no-print">
        <p>© 2024 How Healing 好療癒. All Rights Reserved.</p>
        <p className="mt-2 text-xs">本報告由 AI 輔助生成，僅供參考，不代表醫療建議。</p>
      </div>
    </div>
  );
};

export default ReportView;
