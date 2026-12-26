// AI Service - integrates with backend AI endpoint, falls back to demo responses

const DEMO_RESPONSES = [
  "Great question! **Binary Search** works by repeatedly dividing the search interval in half. If the value is less than the middle element, search the left half; otherwise search the right half. Time complexity: **O(log n)**.\n\n```\nfunction binarySearch(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left <= right) {\n    const mid = Math.floor((left + right) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n  }\n  return -1;\n}\n```",
  "Here are **5 practice MCQs on DBMS**:\n\n1. Which normal form eliminates transitive dependencies? → **3NF**\n2. ACID stands for? → **Atomicity, Consistency, Isolation, Durability**\n3. Which SQL command removes all rows without logging? → **TRUNCATE**\n4. A primary key constraint means? → **Unique + Not Null**\n5. Which join returns matched rows from both tables? → **INNER JOIN**",
  "Here's a **7-day Study Plan** tailored for your upcoming exams:\n\n📅 **Day 1-2**: Data Structures (Trees, Graphs, Heaps)\n📅 **Day 3**: Algorithms (Sorting, Searching, DP)\n📅 **Day 4**: DBMS (SQL, Normalization, Transactions)\n📅 **Day 5**: Operating Systems (Process, Memory, File systems)\n📅 **Day 6**: Computer Networks (TCP/IP, Protocols, Subnetting)\n📅 **Day 7**: Revision + Practice papers\n\n💡 Tip: Use active recall and spaced repetition for better retention!",
  "**Sorting Algorithms Explained:**\n\n| Algorithm | Best | Average | Worst | Stable |\n|-----------|------|---------|-------|--------|\n| Bubble Sort | O(n) | O(n²) | O(n²) | ✅ |\n| Merge Sort | O(n log n) | O(n log n) | O(n log n) | ✅ |\n| Quick Sort | O(n log n) | O(n log n) | O(n²) | ❌ |\n| Heap Sort | O(n log n) | O(n log n) | O(n log n) | ❌ |\n\n🏆 **Best for most cases**: Merge Sort (guaranteed O(n log n), stable).",
  "**Dynamic Programming** breaks complex problems into overlapping subproblems and stores results to avoid recomputation.\n\n**Key insight**: If a problem has:\n1. **Optimal substructure** - optimal solution uses optimal solutions of subproblems\n2. **Overlapping subproblems** - same subproblems solved repeatedly\n\nThen DP applies! Classic examples: Fibonacci, Knapsack, Longest Common Subsequence.",
];

let responseIndex = 0;

export async function chat(messages) {
  try {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('edusphere_token')}` },
      body: JSON.stringify({ messages }),
    });
    if (!response.ok) throw new Error('API unavailable');
    const data = await response.json();
    return data.content;
  } catch {
    // Demo fallback
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
    const resp = DEMO_RESPONSES[responseIndex % DEMO_RESPONSES.length];
    responseIndex++;
    return resp;
  }
}

export async function generateRemarks(studentData) {
  const { name, attendance, gpa, strengths, weaknesses } = studentData;
  await new Promise(r => setTimeout(r, 1500));
  return `${name} has demonstrated ${gpa >= 8.5 ? 'excellent' : gpa >= 7 ? 'commendable' : 'satisfactory'} academic performance this semester with a GPA of ${gpa}. ${attendance >= 85 ? 'Their attendance reflects strong commitment to academics.' : 'Attendance improvement is recommended for better outcomes.'} ${strengths ? `Key strengths observed include: ${strengths}.` : ''} ${weaknesses ? `Areas requiring attention: ${weaknesses}.` : ''} With continued dedication, ${name.split(' ')[0]} shows strong potential for academic excellence. I encourage sustained effort and active participation in all academic activities.`;
}

export async function generateQuizQuestions(topic, count = 5) {
  await new Promise(r => setTimeout(r, 2000));
  const templates = [
    { question: `What is the primary purpose of ${topic}?`, options: ['Data storage', 'Process management', 'Network communication', 'Memory optimization'], correctAnswer: 0, difficulty: 'easy' },
    { question: `Which of the following best describes ${topic}?`, options: ['A programming language', 'A data structure', 'An algorithm paradigm', 'A network protocol'], correctAnswer: 2, difficulty: 'medium' },
    { question: `What is the time complexity associated with ${topic}?`, options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 1, difficulty: 'medium' },
    { question: `${topic} is primarily used in which domain?`, options: ['Web development', 'System programming', 'Database management', 'All of the above'], correctAnswer: 3, difficulty: 'easy' },
    { question: `Which limitation applies to ${topic}?`, options: ['High memory usage', 'Poor scalability', 'Limited to sorted data', 'No major limitations'], correctAnswer: 0, difficulty: 'hard' },
  ];
  return templates.slice(0, count).map((t, i) => ({ id: i + 1, ...t, explanation: `This is a fundamental concept in ${topic}.` }));
}

export async function getStudyRecommendations(performance) {
  await new Promise(r => setTimeout(r, 1000));
  const weak = Object.entries(performance).filter(([, v]) => v < 75).map(([k]) => k);
  if (weak.length === 0) return ['Keep up the excellent work! 🌟', 'Consider taking advanced quizzes to challenge yourself.', 'Help peers in study groups to reinforce your knowledge.'];
  return [
    `Focus extra time on: ${weak.join(', ')}`,
    'Use active recall techniques: test yourself before reviewing notes.',
    'Practice 2-3 past papers per weak subject.',
    'Join study groups for peer learning and discussion.',
    'Schedule daily 45-minute focused revision sessions.',
  ];
}
