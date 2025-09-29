import { QuizItem } from '../types';

export function generateAppsScript(quizData: QuizItem[], subject: string, topic: string): string {
  const quizDataString = JSON.stringify(quizData, null, 2);
  const scriptContentText = `
function createQuiz() {
  // 自動產生的測驗資料
  const quizData = ${quizDataString};
  
  // 建立新的 Google 表單
  const form = FormApp.create('${subject}會考複習測驗 - ${topic}');
  form.setDescription('這是一份由 AI 自動產生的關於「${subject} - ${topic}」的會考複習測驗。');
  
  quizData.forEach((item, index) => {
    // 建立選擇題項目
    const mcqItem = form.addMultipleChoiceItem();
    mcqItem.setTitle((index + 1) + '. ' + item.question);
    
    // 設定選項
    const choices = item.options.map(option => mcqItem.createChoice(option));
    mcqItem.setChoices(choices);
    
    // 將詳解放在 "說明文字" 中，學生提交後可以看到
    mcqItem.setHelpText('詳解：' + item.explanation);
  });
  
  // 可以在表單設定中開啟 "測驗" 功能，並手動設定分數和正確答案
  // 此腳本僅建立題目結構
  
  Logger.log('表單建立成功！編輯連結: ' + form.getEditUrl());
  Logger.log('表單填寫連結: ' + form.getPublishedUrl());
}
`;
  return scriptContentText.trim();
}
