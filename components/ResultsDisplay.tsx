import React, { useState, useEffect, useCallback } from 'react';
import { QuizItem } from '../types';
import { getStudentHtml, getTeacherHtml } from '../utils/quizHtmlGenerator';
import { generateAppsScript } from '../utils/gasScriptGenerator';

interface ResultsDisplayProps {
  quizData: QuizItem[];
  subject: string;
  topic: string;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ quizData, subject, topic }) => {
  const [gasScript, setGasScript] = useState('');
  const [copyButtonText, setCopyButtonText] = useState('複製程式碼');

  useEffect(() => {
    setGasScript(generateAppsScript(quizData, subject, topic));
    // Scroll to results when component is mounted
    const resultsEl = document.getElementById('resultsSection');
    if (resultsEl) {
      resultsEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, [quizData, subject, topic]);

  const handleOpenWindow = useCallback((htmlContent: string) => {
    const newWindow = window.open();
    if (newWindow) {
      newWindow.document.write(htmlContent);
      newWindow.document.close();
    }
  }, []);

  const handleCopyScript = useCallback(() => {
    navigator.clipboard.writeText(gasScript).then(() => {
      setCopyButtonText('已複製！');
      setTimeout(() => setCopyButtonText('複製程式碼'), 2000);
    }).catch(err => {
      console.error('無法複製: ', err);
      setCopyButtonText('複製失敗');
    });
  }, [gasScript]);

  return (
    <div id="resultsSection" className="mt-10">
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">測驗已產生！</h2>
        <p className="text-gray-600 mb-6">您可以開啟測驗卷，或複製下方的程式碼到 Google Apps Script 中建立表單。</p>
        
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => handleOpenWindow(getStudentHtml(quizData, subject, topic))}
            className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-[#f7f7ff] text-[#5a5a82] border border-[#e8e8f8] transition-all duration-300 ease-in-out hover:bg-[#f0f0f8] hover:-translate-y-0.5 hover:shadow-md"
          >
            開啟題目卷 (學生版)
          </button>
          <button
            onClick={() => handleOpenWindow(getTeacherHtml(quizData, subject, topic))}
            className="flex-1 text-center font-bold py-3 px-4 rounded-xl bg-[#f7f7ff] text-[#5a5a82] border border-[#e8e8f8] transition-all duration-300 ease-in-out hover:bg-[#f0f0f8] hover:-translate-y-0.5 hover:shadow-md"
          >
            開啟詳解卷 (教師版)
          </button>
        </div>
        
        <div id="scriptContent">
          <div className="bg-gray-800 text-white p-4 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-300">Google Apps Script</span>
              <button onClick={handleCopyScript} className="bg-gray-600 hover:bg-gray-500 text-white text-xs font-bold py-1 px-3 rounded-md transition">
                {copyButtonText}
              </button>
            </div>
            <pre><code className="block whitespace-pre-wrap text-sm break-all">{gasScript}</code></pre>
          </div>
          <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-800 mb-2">如何使用：</h3>
            <ol className="list-decimal list-inside space-y-1 text-purple-700">
              <li>點擊上方的 '複製程式碼' 按鈕。</li>
              <li>前往 <a href="https://script.google.com/home/projects/create" target="_blank" rel="noopener noreferrer" className="text-purple-600 font-semibold hover:underline">script.google.com</a> 並建立一個新專案。</li>
              <li>刪除編輯器中所有預設程式碼。</li>
              <li>貼上您剛剛複製的內容。</li>
              <li>點擊上方的 '儲存專案' 圖示 (💾)，然後點擊 '執行' 按鈕。</li>
              <li>授權腳本執行後，您的 Google 表單測驗就建立完成了！連結會顯示在執行紀錄中。</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
