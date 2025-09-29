import React, { useState, useCallback } from 'react';
import { QuizItem } from './types';
import { generateQuiz } from './services/geminiService';
import Header from './components/Header';
import QuizForm from './components/QuizForm';
import LoadingIndicator from './components/LoadingIndicator';
import ErrorMessage from './components/ErrorMessage';
import ResultsDisplay from './components/ResultsDisplay';

function App() {
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [numQuestions, setNumQuestions] = useState('10');
  const [quizData, setQuizData] = useState<QuizItem[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!subject || !topic.trim() || !numQuestions) {
      setError("請務必選擇科目、填寫單元和選擇題數！");
      return;
    }

    setError(null);
    setQuizData(null);
    setIsLoading(true);

    try {
      const data = await generateQuiz(subject, topic, numQuestions);
      if (data && data.length > 0) {
        setQuizData(data);
      } else {
        setError("AI 無法生成有效的測驗內容，請檢查您的主題或稍後再試。");
      }
    } catch (err) {
      console.error('Error:', err);
      let friendlyMessage = "發生未知錯誤，請檢查您的網路連線。";
      if (err instanceof Error) {
        const errorMessageText = err.message.toLowerCase();
        if (errorMessageText.includes("503")) {
          friendlyMessage = "Google AI 服務目前無法使用，這通常是暫時性的問題。請稍後幾分鐘再試一次。";
        } else if (errorMessageText.includes("400")) {
          friendlyMessage = "API 請求失敗 (400)：這可能是因為輸入的單元內容不受支援或格式錯誤，請嘗試更換關鍵字。";
        } else if (errorMessageText.includes("429")) {
          friendlyMessage = "API 請求失敗 (429)：您的請求頻率過高，請稍後再試。";
        } else if (errorMessageText.includes("api key") || errorMessageText.includes("403")) {
          friendlyMessage = "API Key 無效或權限不足，請確保環境變數已正確設置。";
        } else {
          friendlyMessage = err.message;
        }
      }
      setError(friendlyMessage);
    } finally {
      setIsLoading(false);
    }
  }, [subject, topic, numQuestions]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-4xl mx-auto">
        <div className="form-card bg-white rounded-2xl p-10 shadow-[0_15px_35px_-5px_rgba(179,179,224,0.15),_0_8px_10px_-6px_rgba(179,179,224,0.15)] transition-all duration-300 ease-in-out">
          <Header />
          <QuizForm
            subject={subject}
            setSubject={setSubject}
            topic={topic}
            setTopic={setTopic}
            numQuestions={numQuestions}
            setNumQuestions={setNumQuestions}
            isLoading={isLoading}
            onSubmit={handleSubmit}
          />
        </div>

        {isLoading && <LoadingIndicator />}
        {error && <ErrorMessage message={error} />}
        {quizData && (
          <ResultsDisplay
            quizData={quizData}
            subject={subject}
            topic={topic}
          />
        )}
      </main>
      <footer className="w-full text-center text-gray-600 py-6 mt-8">
        <p>設計：大溪國中數學領域教師</p>
      </footer>
    </div>
  );
}

export default App;
