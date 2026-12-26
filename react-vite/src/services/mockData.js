// Rich mock data for EduSphere AI demo

export const STUDENTS = [
  { id:'s1', name:'Arjun Sharma',     rollNo:'CS2021001', dept:'Computer Science', semester:4, attendance:87.5, gpa:8.4, email:'arjun@student.edu',   status:'active', joinedDate:'2021-08-01', phone:'9876543210', rank:7  },
  { id:'s2', name:'Meera Patel',      rollNo:'CS2021002', dept:'Computer Science', semester:4, attendance:92.0, gpa:9.1, email:'meera@student.edu',   status:'active', joinedDate:'2021-08-01', phone:'9876543211', rank:2  },
  { id:'s3', name:'Ravi Kumar',       rollNo:'CS2021003', dept:'Computer Science', semester:4, attendance:78.3, gpa:7.6, email:'ravi@student.edu',    status:'active', joinedDate:'2021-08-01', phone:'9876543212', rank:15 },
  { id:'s4', name:'Sneha Iyer',       rollNo:'EC2021001', dept:'Electronics',      semester:4, attendance:94.5, gpa:9.4, email:'sneha@student.edu',   status:'active', joinedDate:'2021-08-01', phone:'9876543213', rank:1  },
  { id:'s5', name:'Karan Singh',      rollNo:'ME2021001', dept:'Mechanical',       semester:4, attendance:80.0, gpa:7.9, email:'karan@student.edu',   status:'active', joinedDate:'2021-08-01', phone:'9876543214', rank:12 },
  { id:'s6', name:'Ananya Das',       rollNo:'CS2021004', dept:'Computer Science', semester:4, attendance:88.5, gpa:8.7, email:'ananya@student.edu',  status:'active', joinedDate:'2021-08-01', phone:'9876543215', rank:5  },
  { id:'s7', name:'Vikram Reddy',     rollNo:'CS2021005', dept:'Computer Science', semester:4, attendance:70.0, gpa:6.8, email:'vikram@student.edu',  status:'active', joinedDate:'2021-08-01', phone:'9876543216', rank:28 },
  { id:'s8', name:'Pooja Mehta',      rollNo:'CS2021006', dept:'Computer Science', semester:4, attendance:95.0, gpa:9.2, email:'pooja@student.edu',   status:'active', joinedDate:'2021-08-01', phone:'9876543217', rank:3  },
  { id:'s9', name:'Rohit Joshi',      rollNo:'IT2021001', dept:'Info Technology',  semester:4, attendance:82.0, gpa:8.0, email:'rohit@student.edu',   status:'active', joinedDate:'2021-08-01', phone:'9876543218', rank:10 },
  { id:'s10',name:'Divya Nair',       rollNo:'CS2021007', dept:'Computer Science', semester:4, attendance:90.0, gpa:8.9, email:'divya@student.edu',   status:'active', joinedDate:'2021-08-01', phone:'9876543219', rank:4  },
];

export const TEACHERS = [
  { id:'t1', name:'Dr. Priya Nair',    email:'priya@teacher.edu',   dept:'Computer Science', subjects:['Data Structures','Algorithms','DBMS'],         phone:'9876543220', qualification:'Ph.D CS', joinedDate:'2019-06-15', status:'active' },
  { id:'t2', name:'Prof. Arun Menon',  email:'arun@teacher.edu',    dept:'Computer Science', subjects:['Operating Systems','Computer Networks'],        phone:'9876543221', qualification:'M.Tech CS', joinedDate:'2020-01-10', status:'active' },
  { id:'t3', name:'Dr. Sunita Rao',    email:'sunita@teacher.edu',  dept:'Electronics',      subjects:['Digital Electronics','Microprocessors'],        phone:'9876543222', qualification:'Ph.D ECE', joinedDate:'2018-07-20', status:'active' },
  { id:'t4', name:'Prof. Rajesh Kumar',email:'rajesh@teacher.edu',  dept:'Mathematics',      subjects:['Discrete Mathematics','Linear Algebra'],        phone:'9876543223', qualification:'M.Sc Maths', joinedDate:'2021-03-05', status:'active' },
  { id:'t5', name:'Dr. Kavitha Pillai',email:'kavitha@teacher.edu', dept:'Computer Science', subjects:['Machine Learning','Artificial Intelligence'],   phone:'9876543224', qualification:'Ph.D AI', joinedDate:'2017-09-12', status:'active' },
];

export const SUBJECTS = [
  { id:'sub1', code:'CS401', name:'Data Structures',       credits:4, dept:'CS', teacher:'Dr. Priya Nair' },
  { id:'sub2', code:'CS402', name:'Algorithms',            credits:4, dept:'CS', teacher:'Dr. Priya Nair' },
  { id:'sub3', code:'CS403', name:'Operating Systems',     credits:3, dept:'CS', teacher:'Prof. Arun Menon' },
  { id:'sub4', code:'CS404', name:'Computer Networks',     credits:3, dept:'CS', teacher:'Prof. Arun Menon' },
  { id:'sub5', code:'CS405', name:'Database Management',   credits:4, dept:'CS', teacher:'Dr. Priya Nair' },
  { id:'sub6', code:'MA401', name:'Discrete Mathematics',  credits:3, dept:'MA', teacher:'Prof. Rajesh Kumar' },
  { id:'sub7', code:'CS406', name:'Machine Learning',      credits:4, dept:'CS', teacher:'Dr. Kavitha Pillai' },
  { id:'sub8', code:'CS407', name:'Software Engineering',  credits:3, dept:'CS', teacher:'Prof. Arun Menon' },
];

export const MARKS = {
  s1: [
    { subjectId:'sub1', name:'Data Structures',     internal:22, assignment:13, midterm:17, endterm:34, total:86, grade:'A' },
    { subjectId:'sub2', name:'Algorithms',           internal:20, assignment:12, midterm:16, endterm:30, total:78, grade:'B+' },
    { subjectId:'sub3', name:'Operating Systems',    internal:21, assignment:14, midterm:15, endterm:32, total:82, grade:'A' },
    { subjectId:'sub4', name:'Computer Networks',    internal:19, assignment:11, midterm:14, endterm:28, total:72, grade:'B' },
    { subjectId:'sub5', name:'Database Management',  internal:23, assignment:14, midterm:18, endterm:36, total:91, grade:'A+' },
    { subjectId:'sub6', name:'Discrete Mathematics', internal:18, assignment:12, midterm:15, endterm:29, total:74, grade:'B' },
  ]
};

export const ATTENDANCE = {
  s1: [
    { subjectId:'sub1', name:'Data Structures',     present:43, total:50, percentage:86.0 },
    { subjectId:'sub2', name:'Algorithms',           present:46, total:50, percentage:92.0 },
    { subjectId:'sub3', name:'Operating Systems',    present:38, total:45, percentage:84.4 },
    { subjectId:'sub4', name:'Computer Networks',    present:42, total:45, percentage:93.3 },
    { subjectId:'sub5', name:'Database Management',  present:40, total:48, percentage:83.3 },
    { subjectId:'sub6', name:'Discrete Mathematics', present:35, total:42, percentage:83.3 },
  ]
};

export const QUIZZES = [
  {
    id:'q1', title:'Data Structures Fundamentals', subject:'Data Structures', duration:30,
    totalMarks:50, difficulty:'medium', scheduledDate:'2026-08-10', status:'available',
    questions: [
      { id:1, question:'Which data structure follows LIFO principle?', options:['Queue','Stack','Tree','Graph'], correctAnswer:1, explanation:'Stack follows Last In First Out (LIFO) principle.', difficulty:'easy' },
      { id:2, question:'What is the time complexity of binary search?', options:['O(n)','O(n²)','O(log n)','O(n log n)'], correctAnswer:2, explanation:'Binary search divides the search space in half each time, giving O(log n) complexity.', difficulty:'medium' },
      { id:3, question:'Which traversal visits root first?', options:['Inorder','Postorder','Preorder','Level order'], correctAnswer:2, explanation:'Preorder traversal visits root, then left, then right.', difficulty:'easy' },
      { id:4, question:'What is the worst case time complexity of QuickSort?', options:['O(n log n)','O(n)','O(n²)','O(log n)'], correctAnswer:2, explanation:'QuickSort worst case occurs when pivot is always smallest/largest element, giving O(n²).', difficulty:'hard' },
      { id:5, question:'Which data structure is used for BFS?', options:['Stack','Queue','Heap','Tree'], correctAnswer:1, explanation:'BFS uses a Queue (FIFO) to explore nodes level by level.', difficulty:'medium' },
    ]
  },
  {
    id:'q2', title:'Database Systems Quiz', subject:'Database Management', duration:25,
    totalMarks:40, difficulty:'hard', scheduledDate:'2026-08-12', status:'available',
    questions: [
      { id:1, question:'Which normal form eliminates transitive dependencies?', options:['1NF','2NF','3NF','BCNF'], correctAnswer:2, explanation:'Third Normal Form (3NF) eliminates transitive functional dependencies.', difficulty:'medium' },
      { id:2, question:'ACID stands for?', options:['Atomic Consistent Isolated Durable','Available Consistent Isolated Direct','Atomic Consistent Integrated Distributed','Atomic Complete Isolated Durable'], correctAnswer:0, explanation:'ACID: Atomicity, Consistency, Isolation, Durability.', difficulty:'easy' },
      { id:3, question:'Which join returns all rows from both tables?', options:['INNER JOIN','LEFT JOIN','RIGHT JOIN','FULL OUTER JOIN'], correctAnswer:3, explanation:'FULL OUTER JOIN returns all rows from both tables, filling NULL where no match.', difficulty:'medium' },
      { id:4, question:'What is a primary key?', options:['Allows duplicates','Uniquely identifies each row','Can be NULL','None of above'], correctAnswer:1, explanation:'A primary key uniquely identifies each row in a table and cannot be NULL.', difficulty:'easy' },
      { id:5, question:'Which command removes all rows from a table without logging?', options:['DELETE','DROP','TRUNCATE','REMOVE'], correctAnswer:2, explanation:'TRUNCATE removes all rows quickly without individual row logging, unlike DELETE.', difficulty:'medium' },
    ]
  },
  {
    id:'q3', title:'Algorithm Analysis', subject:'Algorithms', duration:35,
    totalMarks:60, difficulty:'hard', scheduledDate:'2026-08-15', status:'upcoming',
    questions: [
      { id:1, question:'What does Big-O notation describe?', options:['Best case','Average case','Worst case','Space complexity'], correctAnswer:2, explanation:'Big-O notation describes the upper bound (worst case) of an algorithm\'s time complexity.', difficulty:'easy' },
      { id:2, question:'Dijkstra\'s algorithm solves?', options:['Minimum spanning tree','Shortest path','Maximum flow','Graph coloring'], correctAnswer:1, explanation:'Dijkstra\'s algorithm finds the shortest path between nodes in a weighted graph.', difficulty:'medium' },
      { id:3, question:'Dynamic programming uses?', options:['Greedy choice','Memoization','Backtracking','Divide and conquer only'], correctAnswer:1, explanation:'DP uses memoization (or tabulation) to store results of overlapping subproblems.', difficulty:'medium' },
      { id:4, question:'Which sorting is stable?', options:['QuickSort','HeapSort','Merge Sort','Selection Sort'], correctAnswer:2, explanation:'Merge Sort is a stable sorting algorithm that preserves relative order of equal elements.', difficulty:'medium' },
      { id:5, question:'The Master Theorem is used for?', options:['Graph analysis','Recurrence relations','Greedy algorithms','Dynamic programming'], correctAnswer:1, explanation:'The Master Theorem provides a solution for recurrence relations of the form T(n) = aT(n/b) + f(n).', difficulty:'hard' },
    ]
  },
];

export const QUIZ_ATTEMPTS = [
  { id:'a1', quizId:'q1', studentId:'s1', score:42, totalMarks:50, percentage:84, date:'2026-07-25', timeTaken:25, grade:'A' },
  { id:'a2', quizId:'q2', studentId:'s1', score:28, totalMarks:40, percentage:70, date:'2026-07-20', timeTaken:22, grade:'B' },
];

export const APTITUDE_PUZZLES = [
  { id:'p1', type:'number_series',    difficulty:'easy',   points:10, question:'2, 4, 8, 16, ?', options:['24','32','28','20'], answer:1, explanation:'Each number is multiplied by 2 (geometric series with ratio 2).' },
  { id:'p2', type:'logical_reasoning',difficulty:'medium', points:20, question:'If all roses are flowers and some flowers fade quickly, then:', options:['All roses fade quickly','Some roses may fade quickly','No roses fade quickly','Roses never fade'], answer:1, explanation:'We can only conclude "some roses may fade quickly" based on given information.' },
  { id:'p3', type:'blood_relation',   difficulty:'medium', points:20, question:'A is B\'s sister. B is C\'s brother. C is D\'s father. How is A related to D?', options:['Mother','Aunt','Sister','Grandmother'], answer:1, explanation:'A is B\'s sister → A is C\'s aunt → A is D\'s aunt.' },
  { id:'p4', type:'direction_sense',  difficulty:'easy',   points:10, question:'Ram walks 5km North, then 3km East, then 5km South. How far is he from start?', options:['3km','8km','5km','13km'], answer:0, explanation:'North 5km then South 5km cancels out. Remaining: 3km East. Distance = 3km.' },
  { id:'p5', type:'pattern',          difficulty:'hard',   points:30, question:'Find the odd one out: 121, 169, 196, 225, 234', options:['121','169','234','225'], answer:2, explanation:'All except 234 are perfect squares: 11², 13², 14², 15². 234 is not a perfect square.' },
  { id:'p6', type:'number_series',    difficulty:'medium', points:20, question:'1, 1, 2, 3, 5, 8, 13, ?', options:['18','20','21','24'], answer:2, explanation:'Fibonacci sequence: each number is sum of two preceding numbers. 8+13=21.' },
  { id:'p7', type:'logical_reasoning',difficulty:'hard',   points:30, question:'If TEACHER is coded as VGCEJGT, then how is STUDENT coded?', options:['UVWFGPV','UVWEGPV','UUVFGPV','UVWFGPU'], answer:0, explanation:'Each letter is shifted 2 positions forward in alphabet. S→U, T→V, U→W, D→F, E→G, N→P, T→V.' },
  { id:'p8', type:'blood_relation',   difficulty:'hard',   points:30, question:'Pointing to a man, a woman says "His mother\'s only son\'s wife is my mother." How is the woman related to the man?', options:['Niece','Daughter','Sister','Cousin'], answer:1, explanation:'His mother\'s only son = the man himself. So the man\'s wife is the woman\'s mother. Therefore the woman is the man\'s daughter.' },
  { id:'p9', type:'direction_sense',  difficulty:'medium', points:20, question:'I start facing North, turn right 90°, then left 270°. Which direction am I facing?', options:['North','South','East','West'], answer:3, explanation:'Starting North: +90° right = East; then -270° (left) = East + 90° counterclockwise = North... re-check: +90R = East, then left 270 = East - 270 = East + 90 = North... left 270 = right 90 from East = South, then East = West. Facing West.' },
  { id:'p10',type:'pattern',          difficulty:'easy',   points:10, question:'Complete: 1, 4, 9, 16, 25, ?', options:['30','36','49','35'], answer:1, explanation:'Sequence of perfect squares: 1², 2², 3², 4², 5², 6² = 36.' },
];

export const TIMETABLE = [
  { day:'Monday',    slots:[
    { time:'09:00-10:00', subject:'Data Structures',    teacher:'Dr. Priya Nair',    room:'A101', type:'lecture' },
    { time:'10:00-11:00', subject:'Algorithms',          teacher:'Dr. Priya Nair',    room:'A101', type:'lecture' },
    { time:'11:15-12:15', subject:'Operating Systems',   teacher:'Prof. Arun Menon',  room:'B203', type:'lecture' },
    { time:'14:00-16:00', subject:'Data Structures Lab', teacher:'Dr. Priya Nair',    room:'Lab1', type:'lab'     },
  ]},
  { day:'Tuesday',   slots:[
    { time:'09:00-10:00', subject:'Computer Networks',   teacher:'Prof. Arun Menon',  room:'A102', type:'lecture' },
    { time:'10:00-11:00', subject:'DBMS',                teacher:'Dr. Priya Nair',    room:'A101', type:'lecture' },
    { time:'11:15-12:15', subject:'Discrete Maths',      teacher:'Prof. Rajesh Kumar',room:'B301', type:'lecture' },
    { time:'14:00-15:00', subject:'Machine Learning',    teacher:'Dr. Kavitha Pillai',room:'A203', type:'lecture' },
  ]},
  { day:'Wednesday', slots:[
    { time:'09:00-10:00', subject:'Data Structures',     teacher:'Dr. Priya Nair',    room:'A101', type:'lecture' },
    { time:'10:00-12:00', subject:'DBMS Lab',            teacher:'Dr. Priya Nair',    room:'Lab2', type:'lab'     },
    { time:'14:00-15:00', subject:'Software Engineering',teacher:'Prof. Arun Menon',  room:'B203', type:'lecture' },
  ]},
  { day:'Thursday',  slots:[
    { time:'09:00-10:00', subject:'Algorithms',          teacher:'Dr. Priya Nair',    room:'A101', type:'lecture' },
    { time:'10:00-11:00', subject:'Operating Systems',   teacher:'Prof. Arun Menon',  room:'B203', type:'lecture' },
    { time:'11:15-12:15', subject:'Machine Learning',    teacher:'Dr. Kavitha Pillai',room:'A203', type:'lecture' },
    { time:'14:00-15:00', subject:'Discrete Maths',      teacher:'Prof. Rajesh Kumar',room:'B301', type:'tutorial'},
  ]},
  { day:'Friday',    slots:[
    { time:'09:00-10:00', subject:'Computer Networks',   teacher:'Prof. Arun Menon',  room:'A102', type:'lecture' },
    { time:'10:00-12:00', subject:'Algorithms Lab',      teacher:'Dr. Priya Nair',    room:'Lab1', type:'lab'     },
    { time:'14:00-15:00', subject:'Software Engineering',teacher:'Prof. Arun Menon',  room:'B203', type:'lecture' },
  ]},
  { day:'Saturday',  slots:[
    { time:'09:00-11:00', subject:'Machine Learning Lab',teacher:'Dr. Kavitha Pillai',room:'Lab3', type:'lab'     },
    { time:'11:15-12:15', subject:'Project Review',      teacher:'Dr. Priya Nair',    room:'A101', type:'tutorial'},
  ]},
];

export const EVENTS = [
  { id:'e1', title:'National Hackathon 2026',         type:'hackathon',  date:'2026-08-20', time:'09:00', venue:'Main Auditorium', description:'48-hour coding challenge. Build innovative solutions for social problems. Prizes worth ₹2 Lakhs!', registrationOpen:true, registered:false, participants:148 },
  { id:'e2', title:'AI/ML Seminar by Google',          type:'seminar',    date:'2026-08-15', time:'14:00', venue:'Conference Hall A', description:'Industry experts from Google will discuss the future of AI, LLMs, and career opportunities.', registrationOpen:true, registered:true, participants:89 },
  { id:'e3', title:'Inter-College Cricket Tournament', type:'sports',     date:'2026-08-25', time:'08:00', venue:'Sports Ground', description:'Annual cricket tournament. Teams of 11. Register your department team by Aug 18.', registrationOpen:true, registered:false, participants:32 },
  { id:'e4', title:'Web Development Workshop',         type:'workshop',   date:'2026-08-12', time:'10:00', venue:'Computer Lab 1', description:'Hands-on workshop on React, Next.js, and modern web development. Limited to 30 participants.', registrationOpen:true, registered:true, participants:28 },
  { id:'e5', title:'Coding Competition - CodeFest',    type:'hackathon',  date:'2026-09-05', time:'09:00', venue:'Main Hall', description:'Individual coding competition with problems across arrays, graphs, DP. Multiple difficulty levels.', registrationOpen:false, registered:false, participants:0 },
  { id:'e6', title:'Industry Visit - Infosys',         type:'seminar',    date:'2026-09-10', time:'08:30', venue:'Meet at Gate 1', description:'Industrial visit to Infosys campus Bangalore. Learn about software development practices.', registrationOpen:true, registered:false, participants:45 },
];

export const NOTIFICATIONS = [
  { id:'n1',  type:'marks',       title:'Marks Updated',           message:'Data Structures internal marks have been updated by Dr. Priya Nair.',          timestamp:'2026-08-01T10:30:00', read:false },
  { id:'n2',  type:'quiz',        title:'New Quiz Available',       message:'Algorithms Analysis quiz has been scheduled for Aug 15. Duration: 35 mins.',   timestamp:'2026-08-01T09:15:00', read:false },
  { id:'n3',  type:'report',      title:'Report Available',         message:'Your Semester 4 mid-term report is now available. Download from Reports section.',timestamp:'2026-07-31T16:00:00', read:false },
  { id:'n4',  type:'event',       title:'Event Registration Open',  message:'National Hackathon 2026 registration is now open. Register before Aug 15.',     timestamp:'2026-07-30T11:00:00', read:true  },
  { id:'n5',  type:'attendance',  title:'Attendance Alert',         message:'Your Computer Networks attendance is 75%. Minimum required: 80%. Please attend classes.', timestamp:'2026-07-29T08:00:00', read:true },
  { id:'n6',  type:'assignment',  title:'Assignment Submission',    message:'ML Assignment 2 due in 3 days. Submit via the portal before Aug 4, 11:59 PM.',   timestamp:'2026-07-28T14:30:00', read:true  },
  { id:'n7',  type:'general',     title:'Holiday Notice',           message:'College will remain closed on Aug 15 (Independence Day). Classes resume Aug 16.', timestamp:'2026-07-27T09:00:00', read:true  },
  { id:'n8',  type:'quiz',        title:'Quiz Result',              message:'You scored 84% in Data Structures Fundamentals quiz. Great work!',               timestamp:'2026-07-25T18:00:00', read:true  },
];

export const REPORTS = [
  {
    id:'r1', studentId:'s1', studentName:'Arjun Sharma', rollNo:'CS2021001', semester:4, dept:'Computer Science',
    attendance:87.5, assignmentScore:13.2, quizScore:42, behaviour:4, grade:'A',
    strengths:'Strong analytical and problem-solving skills. Excellent performance in DBMS and Data Structures.',
    weaknesses:'Needs improvement in Computer Networks. Attendance slightly below desired level.',
    remarks:'Arjun has demonstrated consistent performance throughout the semester. He actively participates in class discussions and shows initiative in group projects. With focused effort on weaker subjects, he has great potential to achieve distinction.',
    suggestions:'Focus on Computer Networks fundamentals. Maintain attendance above 90%. Consider joining study groups for collaborative learning.',
    teacherName:'Dr. Priya Nair', date:'2026-07-30', status:'published'
  },
];

export const LEADERBOARD = [
  { rank:1, id:'s4',  name:'Sneha Iyer',    avatar:'SI', dept:'Electronics',     score:94.2, quizzes:15, badges:8  },
  { rank:2, id:'s2',  name:'Meera Patel',   avatar:'MP', dept:'Computer Science', score:91.8, quizzes:14, badges:7  },
  { rank:3, id:'s8',  name:'Pooja Mehta',   avatar:'PM', dept:'Computer Science', score:90.5, quizzes:16, badges:9  },
  { rank:4, id:'s10', name:'Divya Nair',    avatar:'DN', dept:'Computer Science', score:88.9, quizzes:13, badges:6  },
  { rank:5, id:'s6',  name:'Ananya Das',    avatar:'AD', dept:'Computer Science', score:87.6, quizzes:12, badges:5  },
  { rank:6, id:'s9',  name:'Rohit Joshi',   avatar:'RJ', dept:'Info Technology',  score:85.3, quizzes:11, badges:4  },
  { rank:7, id:'s1',  name:'Arjun Sharma',  avatar:'AS', dept:'Computer Science', score:84.0, quizzes:12, badges:5  },
  { rank:8, id:'s3',  name:'Ravi Kumar',    avatar:'RK', dept:'Computer Science', score:78.5, quizzes:9,  badges:3  },
  { rank:9, id:'s5',  name:'Karan Singh',   avatar:'KS', dept:'Mechanical',       score:76.2, quizzes:8,  badges:2  },
  { rank:10,id:'s7',  name:'Vikram Reddy',  avatar:'VR', dept:'Computer Science', score:68.9, quizzes:7,  badges:1  },
];

export const ANNOUNCEMENTS = [
  { id:'an1', title:'Semester Exam Schedule Released', content:'The Semester 4 end-term examination schedule has been released. Exams start from September 1, 2026. Visit the Academic section for the complete timetable.', author:'Academic Department', date:'2026-08-01', priority:'high' },
  { id:'an2', title:'New Library Books Available', content:'200+ new technical books on AI, ML, Cloud Computing, and System Design have been added to the library. Available for borrowing from Aug 5.', author:'Library', date:'2026-07-30', priority:'medium' },
  { id:'an3', title:'Placement Drive - Infosys', content:'Infosys is visiting campus for placement on Sept 15. Eligible: 7.5 CGPA, no current backlogs. Register on the placement portal by Aug 25.', author:'Placement Cell', date:'2026-07-28', priority:'high' },
];

export const ASSIGNMENTS = [
  { id:'as1', subject:'Data Structures',    title:'Implement AVL Tree with all rotations', dueDate:'2026-08-08', maxMarks:15, submitted:true,  score:13, status:'graded'    },
  { id:'as2', subject:'Machine Learning',   title:'Implement Linear Regression from scratch', dueDate:'2026-08-04', maxMarks:20, submitted:false, score:null, status:'pending'   },
  { id:'as3', subject:'Computer Networks',  title:'Simulate TCP/IP protocol using Python', dueDate:'2026-08-10', maxMarks:15, submitted:false, score:null, status:'pending'   },
  { id:'as4', subject:'DBMS',               title:'Design ER diagram for Hospital Management', dueDate:'2026-07-25', maxMarks:15, submitted:true,  score:14, status:'graded'    },
  { id:'as5', subject:'Algorithms',         title:'Implement and analyze sorting algorithms', dueDate:'2026-08-15', maxMarks:20, submitted:false, score:null, status:'upcoming'  },
];

export const AUDIT_LOGS = [
  { id:'l1',  timestamp:'2026-08-01T13:45:00', user:'admin@edusphere.edu', action:'Created teacher account', module:'User Management', ip:'192.168.1.100', status:'success' },
  { id:'l2',  timestamp:'2026-08-01T13:20:00', user:'priya@teacher.edu',   action:'Updated marks for CS2021001', module:'Gradebook',        ip:'192.168.1.105', status:'success' },
  { id:'l3',  timestamp:'2026-08-01T12:55:00', user:'arjun@student.edu',   action:'Submitted quiz attempt',     module:'Quiz',             ip:'192.168.1.120', status:'success' },
  { id:'l4',  timestamp:'2026-08-01T12:30:00', user:'unknown',             action:'Failed login attempt',       module:'Auth',             ip:'203.0.113.42',  status:'error'   },
  { id:'l5',  timestamp:'2026-08-01T12:10:00', user:'priya@teacher.edu',   action:'Generated student report',   module:'Reports',          ip:'192.168.1.105', status:'success' },
  { id:'l6',  timestamp:'2026-08-01T11:50:00', user:'admin@edusphere.edu', action:'Viewed system logs',         module:'Admin',            ip:'192.168.1.100', status:'success' },
  { id:'l7',  timestamp:'2026-08-01T11:30:00', user:'arun@teacher.edu',    action:'Marked attendance',          module:'Attendance',       ip:'192.168.1.106', status:'success' },
  { id:'l8',  timestamp:'2026-08-01T11:05:00', user:'meera@student.edu',   action:'Downloaded report PDF',      module:'Reports',          ip:'192.168.1.125', status:'success' },
  { id:'l9',  timestamp:'2026-08-01T10:45:00', user:'admin@edusphere.edu', action:'Changed system settings',    module:'Settings',         ip:'192.168.1.100', status:'success' },
  { id:'l10', timestamp:'2026-08-01T10:20:00', user:'unknown',             action:'Failed login attempt',       module:'Auth',             ip:'198.51.100.23', status:'error'   },
];

export const SYSTEM_STATS = {
  totalStudents: 248,
  totalTeachers: 18,
  activeCourses: 24,
  totalDepartments: 6,
  storageUsed: '12.4 GB',
  storageTotal: '50 GB',
  storagePercent: 24.8,
  uptime: '99.9%',
  todayLogins: 142,
  activeNow: 37,
  emailsSentToday: 24,
  apiCallsToday: 1842,
};

export const PERFORMANCE_TREND = {
  labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
  datasets: [
    { label: 'GPA', data: [7.8, 8.1, 8.2, 8.4], color: '#6366f1' },
    { label: 'Attendance %', data: [82, 85, 86, 87.5], color: '#10b981' },
    { label: 'Quiz Avg %', data: [72, 76, 80, 84], color: '#f59e0b' },
  ]
};
