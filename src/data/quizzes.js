export const seedQuizzes = [
  {
    id: 1, courseId: 1, title: "React Fundamentals Quiz",
    questions: [
      { id: 1, question: "What hook manages state in React?",
        options: ["useState", "useEffect", "useRef", "useMemo"], correct: 0 },
      { id: 2, question: "JSX stands for?",
        options: ["Java Syntax XML", "JavaScript XML", "JSON Syntax", "None"], correct: 1 },
      { id: 3, question: "Which is NOT a React hook?",
        options: ["useState", "useFetch", "useEffect", "useContext"], correct: 1 },
    ],
  },
  {
    id: 2, courseId: 2, title: "Laravel Basics Quiz",
    questions: [
      { id: 1, question: "Laravel uses which templating engine?",
        options: ["Twig", "Blade", "Smarty", "Pug"], correct: 1 },
      { id: 2, question: "Eloquent is a ___ ?",
        options: ["Templating Engine", "ORM", "Router", "Mailer"], correct: 1 },
    ],
  },
];