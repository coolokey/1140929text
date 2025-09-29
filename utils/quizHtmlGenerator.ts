import { QuizItem } from '../types';

export function getStudentHtml(quizData: QuizItem[], subject: string, topic: string): string {
    return `
    <!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>會考複習測驗 - ${subject}: ${topic}</title><script src="https://cdn.tailwindcss.com"><\/script><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet"><style> body { font-family: 'Noto Sans TC', sans-serif; } </style></head>
    <body class="bg-gray-100 p-8"><div class="max-w-3xl mx-auto bg-white p-10 rounded-lg shadow">
        <h1 class="text-3xl font-bold border-b pb-4 mb-6">會考複習測驗: ${subject} - ${topic}</h1>
        <div class="space-y-6">
            ${quizData.map((item, index) => `
                <div class="question-item">
                    <h3 class="font-bold text-gray-800 text-lg">${index + 1}. ${item.question}</h3>
                    <ul class="mt-4 space-y-2">
                        ${item.options.map(option => `<li class="p-3 border rounded-md text-gray-700"> &nbsp; ${option}</li>`).join('')}
                    </ul>
                </div>
            `).join('<hr class="my-6">')}
        </div>
    </div></body></html>`;
}

export function getTeacherHtml(quizData: QuizItem[], subject: string, topic: string): string {
    return `
    <!DOCTYPE html><html lang="zh-Hant"><head><meta charset="UTF-8"><title>會考複習詳解 - ${subject}: ${topic}</title><script src="https://cdn.tailwindcss.com"><\/script><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&display=swap" rel="stylesheet"><style> body { font-family: 'Noto Sans TC', sans-serif; } </style></head>
    <body class="bg-gray-100 p-8"><div class="max-w-3xl mx-auto bg-white p-10 rounded-lg shadow">
        <h1 class="text-3xl font-bold border-b pb-4 mb-6">會考複習詳解: ${subject} - ${topic}</h1>
        <div class="space-y-6">
            ${quizData.map((item, index) => `
                <div class="question-item">
                    <h3 class="font-bold text-gray-800 text-lg">${index + 1}. ${item.question}</h3>
                    <ul class="mt-4 space-y-2">
                        ${item.options.map(option => `<li class="p-3 border rounded-md text-gray-700 ${option === item.answer ? 'bg-green-100 border-green-300' : ''}"> &nbsp; ${option}</li>`).join('')}
                    </ul>
                    <div class="mt-4">
                        <button class="toggle-answer-btn text-sm text-purple-600 font-semibold">顯示詳解</button>
                        <div class="answer-content hidden mt-3 p-3 bg-purple-50 border border-purple-200 rounded-lg text-sm">
                            <p class="mt-1 text-purple-800"><strong>詳解：</strong>${item.explanation}</p>
                        </div>
                    </div>
                </div>
            `).join('<hr class="my-6">')}
        </div>
    </div>
    <script>
        document.querySelectorAll('.toggle-answer-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const content = btn.nextElementSibling;
                content.classList.toggle('hidden');
                btn.textContent = content.classList.contains('hidden') ? '顯示詳解' : '隱藏詳解';
            });
        });
    <\/script></body></html>`;
}
