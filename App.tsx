import React, { useState } from 'react';
import Header from './components/Header';
import Landing from './components/Landing';
import QuizForm from './components/QuizForm';
import LoadingScreen from './components/LoadingScreen';
import ReportView from './components/ReportView';
import { AppStep, FileData, QuizData, DEFAULT_QUIZ_DATA } from './types';
import { generateHumanDesignReport } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.LANDING);
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [reportMarkdown, setReportMarkdown] = useState<string>("");
  
  // Handlers
  const handleFileSelect = (data: FileData) => {
    setFileData(data);
    setStep(AppStep.QUIZ);
  };

  const handleQuizSubmit = async (data: QuizData) => {
    if (!fileData) return;
    
    setStep(AppStep.ANALYZING);
    
    try {
      const report = await generateHumanDesignReport(fileData, data);
      setReportMarkdown(report);
      setStep(AppStep.RESULT);
    } catch (error) {
      console.error(error);
      alert("分析過程中發生錯誤，請檢查您的 API Key 或稍後再試。");
      setStep(AppStep.QUIZ);
    }
  };

  const handleReset = () => {
    setStep(AppStep.LANDING);
    setFileData(null);
    setReportMarkdown("");
  };

  return (
    <div className="min-h-screen font-sans text-wood-800 pb-10 bg-cream">
      {step !== AppStep.ANALYZING && <Header />}
      
      <main className="container mx-auto">
        {step === AppStep.LANDING && (
          <Landing 
            onStart={() => {}} // triggered by file select inside Landing
            onFileSelect={handleFileSelect}
          />
        )}

        {step === AppStep.QUIZ && (
          <div className="animate-fade-in">
             <div className="text-center mt-8 mb-4">
                <span className="inline-block px-4 py-1.5 bg-sand-100 text-terracotta-700 rounded-full text-xs font-bold tracking-widest uppercase">
                  步驟 2 / 3
                </span>
             </div>
             {fileData && (
               <div className="mx-auto mt-4 w-40 h-40 rounded-xl overflow-hidden border-4 border-white shadow-lg rotate-2 hover:rotate-0 transition-transform duration-500">
                 <img src={fileData.previewUrl} alt="Chart Preview" className="w-full h-full object-cover" />
               </div>
             )}
             <QuizForm onSubmit={handleQuizSubmit} />
          </div>
        )}

        {step === AppStep.ANALYZING && (
          <LoadingScreen />
        )}

        {step === AppStep.RESULT && (
          <ReportView markdown={reportMarkdown} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;