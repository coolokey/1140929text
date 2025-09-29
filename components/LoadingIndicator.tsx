import React from 'react';

const LoadingIndicator: React.FC = () => {
  return (
    <div className="text-center mt-8">
      <div className="loader inline-block border-4 border-gray-200 border-t-4 border-t-[#a3bcf9] rounded-full w-10 h-10 animate-spin"></div>
      <p className="text-gray-600 mt-4 font-medium">AI 正在努力思考中，請稍候...</p>
    </div>
  );
};

export default LoadingIndicator;
