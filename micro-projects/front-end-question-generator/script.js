const interviewQuestions = [
  // HTML Questions
  {
    id: 1,
    category: 'HTML',
    difficulty: 'Junior',
    question: 'What is semantic HTML?',
    answer:
      'Semantic HTML uses elements that describe the meaning and purpose of their content, such as header, nav, main, section, and footer.',
  },
  {
    id: 2,
    category: 'HTML',
    difficulty: 'Junior',
    question: 'What is the difference between a div and a span?',
    answer:
      'A div is a generic block-level container by default, while a span is a generic inline container by default.',
  },
  {
    id: 3,
    category: 'HTML',
    difficulty: 'Junior',
    question: 'What is the purpose of the alt attribute?',
    answer:
      'The alt attribute provides a text alternative for an image, improving accessibility and providing context when an image cannot load.',
  },
  {
    id: 4,
    category: 'HTML',
    difficulty: 'Junior',
    question: 'What is the difference between an id and a class?',
    answer:
      'An id uniquely identifies an element within a document, while a class can be shared by multiple elements.',
  },
  {
    id: 5,
    category: 'HTML',
    difficulty: 'Junior',
    question: 'Why are labels important in HTML forms?',
    answer:
      'Labels identify the purpose of form controls, improve accessibility, and help users interact with inputs.',
  },

  // CSS Questions
  {
    id: 6,
    category: 'CSS',
    difficulty: 'Junior',
    question: 'What is the CSS box model?',
    answer:
      'The CSS box model describes how an element is structured using content, padding, border, and margin.',
  },
  {
    id: 7,
    category: 'CSS',
    difficulty: 'Junior',
    question: 'What is the difference between Flexbox and CSS Grid?',
    answer:
      'Flexbox is primarily designed for one-dimensional layouts, while CSS Grid is designed for two-dimensional layouts involving rows and columns.',
  },
  {
    id: 8,
    category: 'CSS',
    difficulty: 'Junior',
    question: 'What is CSS specificity?',
    answer:
      'Specificity determines which selector takes precedence when competing CSS declarations have the same cascade priority.',
  },
  {
    id: 9,
    category: 'CSS',
    difficulty: 'Junior',
    question: 'What are media queries?',
    answer:
      'Media queries conditionally apply CSS based on characteristics such as viewport width, device orientation, or user preferences.',
  },
  {
    id: 10,
    category: 'CSS',
    difficulty: 'Junior',
    question: 'What is the difference between rem and em?',
    answer:
      'A rem unit is relative to the root element font size. An em unit is relative to the element font size, or its parent font size when used for the font-size property.',
  },

  // JavaScript Questions
  {
    id: 11,
    category: 'JavaScript',
    difficulty: 'Junior',
    question: 'What is the difference between let and const?',
    answer:
      'Both are block-scoped. Let allows reassignment, while const prevents reassignment of the variable binding.',
  },
  {
    id: 12,
    category: 'JavaScript',
    difficulty: 'Junior',
    question: 'What is the difference between == and ===?',
    answer:
      'The equality operator == can perform type coercion, while the strict equality operator === compares without type coercion.',
  },
  {
    id: 13,
    category: 'JavaScript',
    difficulty: 'Junior',
    question: 'What is the DOM?',
    answer:
      'The Document Object Model is a tree-like representation of a document that JavaScript can access and manipulate.',
  },
  {
    id: 14,
    category: 'JavaScript',
    difficulty: 'Junior',
    question: 'What is the difference between map and forEach?',
    answer:
      'Map creates a new array from the results of a callback function, while forEach executes a callback for each element and returns undefined.',
  },
  {
    id: 15,
    category: 'JavaScript',
    difficulty: 'Junior',
    question: 'What is a JavaScript promise?',
    answer:
      'A promise is an object representing the eventual completion or failure of an asynchronous operation. It can be pending, fulfilled, or rejected.',
  },

  // React Questions
  {
    id: 16,
    category: 'React',
    difficulty: 'Junior',
    question: 'What is a React component?',
    answer:
      'A React component is a reusable piece of user interface that can accept props and return React elements describing what should be displayed.',
  },
  {
    id: 17,
    category: 'React',
    difficulty: 'Junior',
    question: 'What is the difference between props and state?',
    answer:
      'Props are read-only inputs passed to a component, while state is data managed by a component that can change over time.',
  },
  {
    id: 18,
    category: 'React',
    difficulty: 'Junior',
    question: 'What is the purpose of the useState hook?',
    answer:
      'The useState hook allows a functional component to store state and update it, causing React to schedule a re-render when the state changes.',
  },
  {
    id: 19,
    category: 'React',
    difficulty: 'Junior',
    question: 'What is the purpose of the useEffect hook?',
    answer:
      'The useEffect hook allows a component to synchronize with external systems, such as network connections, timers, and browser APIs.',
  },
  {
    id: 20,
    category: 'React',
    difficulty: 'Junior',
    question: 'Why are keys important when rendering lists in React?',
    answer:
      'Keys help React identify individual list items and track their identity when items are added, removed, or reordered.',
  },
];

const getRandomQuestion = (questions) => {
  const randIndex = Math.floor(Math.random() * questions.length);
  return questions[randIndex];
};

const generateInterviewQuestion = () => {
  const selectedQuestion = getRandomQuestion(interviewQuestions);
  const { category, difficulty, question, answer } = selectedQuestion;

  return `
========================================
      FRONT-END INTERVIEW PRACTICE
========================================

Category: ${category}
Difficulty: ${difficulty}

Question:
${question}

Answer:
${answer}

========================================
`;
};

const interviewPractice = generateInterviewQuestion();

console.log(interviewPractice);
