import React from 'react';

interface QuizFormProps {
  subject: string;
  setSubject: (value: string) => void;
  topic: string;
  setTopic: (value: string) => void;
  numQuestions: string;
  setNumQuestions: (value: string) => void;
  isLoading: boolean;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

const subjects = ["國文", "英文", "數學", "地理", "歷史", "公民", "生物", "理化", "地科"];
const questionCounts = ["5", "10", "15", "20"];

const QuizForm: React.FC<QuizFormProps> = ({
  subject,
  setSubject,
  topic,
  setTopic,
  numQuestions,
  setNumQuestions,
  isLoading,
  onSubmit
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label htmlFor="quizSubject" className="block text-sm font-medium text-gray-700 mb-1">選擇科目</label>
        <select
          id="quizSubject"
          name="quizSubject"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        >
          <option value="" disabled>請選擇一個科目</option>
          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="quizTopic" className="block text-sm font-medium text-gray-700 mb-1">測驗單元/章節</label>
        <input
          type="text"
          id="quizTopic"
          name="quizTopic"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
          placeholder="例如：唐詩、過去完成式、板塊構造"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="numQuestions" className="block text-sm font-medium text-gray-700 mb-1">題目數量</label>
        <select
          id="numQuestions"
          name="numQuestions"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-purple-500 focus:border-purple-500 transition"
          value={numQuestions}
          onChange={(e) => setNumQuestions(e.target.value)}
          required
        >
          {questionCounts.map(count => <option key={count} value={count}>{count} 題</option>)}
        </select>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center gap-3 text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 bg-gradient-to-r from-[#a3bcf9] to-[#d4bbf3] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-[0_10px_15px_-3px_rgba(163,188,249,0.3),_0_4px_6px_-4px_rgba(212,187,243,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <span>{isLoading ? '產生中...' : '產生測驗卷'}</span>
      </button>
    </form>
  );
};

export default QuizForm;
