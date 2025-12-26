import React, { useState } from 'react';
import { QuizData, TONE_OPTIONS, DEPTH_OPTIONS, DEFAULT_QUIZ_DATA } from '../types';

interface QuizFormProps {
  onSubmit: (data: QuizData) => void;
}

const QuizForm: React.FC<QuizFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<QuizData>(DEFAULT_QUIZ_DATA);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass = "w-full p-4 bg-white border border-sand-200 rounded-xl focus:ring-2 focus:ring-terracotta-500 focus:border-transparent outline-none transition-shadow text-wood-900 placeholder-sand-400";
  const labelClass = "block text-sm font-bold text-wood-800 mb-2 tracking-wide";

  return (
    <div className="w-full max-w-3xl mx-auto py-8 px-4">
      <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-sand-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sand-300 to-terracotta-500"></div>
        
        <h2 className="text-3xl font-serif font-bold text-wood-900 mb-2">讓我們更了解您</h2>
        <p className="text-gray-500 mb-8 text-base">您回答得越真實、具體，AI 生成的解析就越能觸動您的核心。</p>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className={labelClass}>最近想改善的事情</label>
              <input required name="improvementArea" value={formData.improvementArea} onChange={handleChange} className={inputClass} placeholder="例如：工作與生活的平衡、情緒管理..." />
            </div>
            <div>
              <label className={labelClass}>目前最卡/最困擾的地方</label>
              <input required name="stuckPoint" value={formData.stuckPoint} onChange={handleChange} className={inputClass} placeholder="例如：拖延症、無法拒絕別人..." />
            </div>
          </div>

          <div>
            <label className={labelClass}>希望解析回答的一個具體問題</label>
            <input required name="specificQuestion" value={formData.specificQuestion} onChange={handleChange} className={inputClass} placeholder="例如：這份工作適合我嗎？我該如何改善與伴侶的關係？" />
          </div>

          <div>
            <label className={labelClass}>做決定時最困惑的地方</label>
            <textarea required name="decisionConfusion" value={formData.decisionConfusion} onChange={handleChange} className={`${inputClass} h-24 resize-none`} placeholder="請描述您在做選擇時，內心通常會經歷什麼樣的掙扎..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className={labelClass}>重複的人生循環/模式</label>
              <input name="lifeCycle" value={formData.lifeCycle} onChange={handleChange} className={inputClass} placeholder="例如：總是遇到不對的人、總是虎頭蛇尾..." />
            </div>
            <div>
              <label className={labelClass}>想看清楚的主題</label>
              <input name="focusTheme" value={formData.focusTheme} onChange={handleChange} className={inputClass} placeholder="例如：天賦使命、金錢觀、親密關係..." />
            </div>
          </div>

          <div>
            <label className={labelClass}>這次解析想得到的東西</label>
            <input required name="desiredOutcome" value={formData.desiredOutcome} onChange={handleChange} className={inputClass} placeholder="例如：清晰的方向、內心的平靜、行動的力量..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className={labelClass}>解析語氣</label>
              <div className="relative">
                <select name="tone" value={formData.tone} onChange={handleChange} className={`${inputClass} appearance-none cursor-pointer`}>
                  {TONE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-sand-500">▼</div>
              </div>
            </div>
            <div>
              <label className={labelClass}>報告深度</label>
              <div className="relative">
                <select name="depth" value={formData.depth} onChange={handleChange} className={`${inputClass} appearance-none cursor-pointer`}>
                  {DEPTH_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-sand-500">▼</div>
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>特別備註 (選填)</label>
            <textarea name="remarks" value={formData.remarks} onChange={handleChange} className={`${inputClass} h-24 resize-none`} placeholder="還有什麼是我們應該知道的嗎？" />
          </div>

          <button 
            type="submit" 
            className="w-full py-5 px-6 bg-terracotta-600 hover:bg-terracotta-700 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            開始生成我的專屬解析
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuizForm;