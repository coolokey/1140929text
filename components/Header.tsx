import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="border-b border-gray-200 pb-4 mb-8">
      <div className="flex items-center gap-4">
        <img
          src="https://www.dsjh.tyc.edu.tw/uploads/tadnews/image/images/dsjh2016-2.gif"
          alt="大溪國中校徽"
          className="h-16 w-16 flex-shrink-0"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
        <div className="flex-grow">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-left">AI 國中會考複習測驗產生器</h1>
          <p className="text-gray-500 mt-1 text-left">專為會考複習設計！選擇科目、題數並輸入單元，AI 將自動生成測驗卷及詳解。</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
