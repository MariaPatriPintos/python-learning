const lessons = [
  {
    id: "intro",
    title: "1) What is Python?",
    body: `
      <p>Python is a beginner-friendly programming language.</p>
      <p>You can use it for websites, automation, data science, and AI.</p>
      <pre>print("Hello, world!")</pre>
      <p><strong>Try this:</strong> open Python and run that line.</p>
    `,
    quiz: {
      question: "Which function prints text to the screen in Python?",
      options: ["show()", "echo()", "print()", "writeLine()"],
      answer: 2
    },
    exercise: {
      title: "Exercise: Your first print",
      instructions: 'Write one line that prints: Hello Python',
      hint: 'Use print("Hello Python")',
      matchMode: "any",
      acceptedAnswers: ['print("hello python")', "print('hello python')"]
    }
  },
  {
    id: "variables",
    title: "2) Variables",
    body: `
      <p>Variables store values in memory.</p>
      <pre>
name = "Ana"
age = 20
is_student = True
print(name, age, is_student)
      </pre>
      <p>You don't need to write a type like <code>string</code> or <code>int</code> first.</p>
    `,
    quiz: {
      question: "Which line creates a variable with text?",
      options: ['city = "Rio"', "city == Rio", "string city = Rio", "city := Rio"],
      answer: 0
    },
    exercise: {
      title: "Exercise: Create variables",
      instructions: "Create two variables: name as text and age as a number, then print both.",
      hint: 'Example: name = "Lia" and age = 22',
      acceptedAnswers: ["name", "age", "print"]
    }
  },
  {
    id: "conditions",
    title: "3) If / Else",
    body: `
      <p>Use conditions to make decisions in your program.</p>
      <pre>
age = 17
if age >= 18:
    print("Adult")
else:
    print("Minor")
      </pre>
      <p>Python uses indentation (spaces) to define blocks.</p>
    `,
    quiz: {
      question: "What does Python use to define code blocks?",
      options: ["Braces {}", "Semicolons ;", "Indentation", "Parentheses ()"],
      answer: 2
    },
    exercise: {
      title: "Exercise: Build a condition",
      instructions: "Write an if/else that prints Adult when age >= 18 and Minor otherwise.",
      hint: "Use if age >= 18: and else:",
      acceptedAnswers: ["if", "else", "print"]
    }
  },
  {
    id: "loops",
    title: "4) Loops",
    body: `
      <p>Loops repeat code multiple times so you do not copy and paste the same lines.</p>
      <p><strong>When to use a for loop:</strong> when you know the number of repetitions (or you are iterating a list).</p>
      <pre>
for i in range(3):
    print(i)
      </pre>
      <p>Output: 0, 1, 2</p>
      <p><strong>range(start, stop)</strong> includes start and excludes stop.</p>
      <pre>
for n in range(1, 6):
    print(n)
# Output: 1, 2, 3, 4, 5
      </pre>
      <p><strong>When to use a while loop:</strong> when you want to repeat until a condition becomes False.</p>
      <pre>
count = 1
while count <= 3:
    print(count)
    count += 1
      </pre>
      <p><strong>Important:</strong> keep indentation correct and always update the variable in while loops to avoid infinite loops.</p>
    `,
    quiz: {
      question: "What does <code>range(3)</code> produce?",
      options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "Only 3"],
      answer: 1
    },
    exercise: {
      title: "Exercise: Loop practice",
      instructions: "Write a for loop that prints numbers 1 to 5.",
      hint: "Try range(1, 6)",
      acceptedAnswers: ["for", "range", "print"]
    }
  },
  {
    id: "functions",
    title: "5) Functions",
    body: `
      <p>Functions help you reuse code.</p>
      <pre>
def greet(name):
    print("Hello", name)

greet("Sam")
      </pre>
      <p>Use <code>def</code> to define a function.</p>
    `,
    quiz: {
      question: "Which keyword defines a function in Python?",
      options: ["func", "define", "def", "lambda"],
      answer: 2
    },
    exercise: {
      title: "Exercise: Create a function",
      instructions: "Create a function named square that returns n * n.",
      hint: "Use def square(n): then return n * n",
      acceptedAnswers: ["def square", "return", "*"]
    }
  },
  {
    id: "lists",
    title: "6) Lists",
    body: `
      <p>A list stores multiple values in one variable.</p>
      <pre>
fruits = ["apple", "banana", "orange"]
print(fruits[0])
      </pre>
      <p>List indexes start at 0.</p>
    `,
    quiz: {
      question: "What is the first index of a Python list?",
      options: ["0", "1", "-1", "It has no index"],
      answer: 0
    },
    exercise: {
      title: "Exercise: Create a list",
      instructions: "Create a list called colors with 3 items and print the second item.",
      hint: 'colors = ["red", "blue", "green"] then print(colors[1])',
      acceptedAnswers: ["colors", "[", "]", "print", "[1]"]
    }
  },
  {
    id: "dictionaries",
    title: "7) Dictionaries",
    body: `
      <p>Dictionaries store key-value pairs.</p>
      <pre>
student = {"name": "Nina", "age": 19}
print(student["name"])
      </pre>
      <p>Keys help you access values by name.</p>
    `,
    quiz: {
      question: "Which syntax reads the value of key name?",
      options: ['student.name', 'student["name"]', "student(name)", "student->name"],
      answer: 1
    },
    exercise: {
      title: "Exercise: Build a dictionary",
      instructions: "Create a dictionary called car with keys brand and year, then print brand.",
      hint: 'car = {"brand": "Ford", "year": 2020}',
      acceptedAnswers: ["car", "brand", "year", "print"]
    }
  },
  {
    id: "while-loop",
    title: "8) While Loop",
    body: `
      <p>A while loop repeats while a condition is True.</p>
      <pre>
count = 1
while count <= 3:
    print(count)
    count += 1
      </pre>
      <p>Always update the loop variable to avoid infinite loops.</p>
    `,
    quiz: {
      question: "What can happen if you never update the while condition?",
      options: ["Syntax error", "Program prints once", "Infinite loop", "Auto-stop at 10"],
      answer: 2
    },
    exercise: {
      title: "Exercise: Count with while",
      instructions: "Use while to print numbers from 1 to 5.",
      hint: "Start with n = 1 and use n += 1",
      acceptedAnswers: ["while", "print", "+= 1"]
    }
  },
  {
    id: "modules",
    title: "9) Modules",
    body: `
      <p>Modules let you reuse code from Python libraries.</p>
      <pre>
import math
print(math.sqrt(16))
      </pre>
      <p>Use <code>import</code> to bring a module into your file.</p>
    `,
    quiz: {
      question: "Which keyword loads a module?",
      options: ["include", "module", "import", "use"],
      answer: 2
    },
    exercise: {
      title: "Exercise: Use random",
      instructions: "Import random and print a number from 1 to 10.",
      hint: "Use random.randint(1, 10)",
      acceptedAnswers: ["import random", "randint", "1", "10"]
    }
  },
  {
    id: "files",
    title: "10) Files",
    body: `
      <p>Python can read and write files.</p>
      <pre>
with open("notes.txt", "w") as f:
    f.write("My first file")
      </pre>
      <p><code>with</code> closes the file automatically.</p>
    `,
    quiz: {
      question: "Why use with open(...)?",
      options: ["Faster printing", "Auto-close the file", "Create lists", "Loop through code"],
      answer: 1
    },
    exercise: {
      title: "Exercise: Write text file",
      instructions: "Write code that opens todo.txt in write mode and writes one task.",
      hint: 'with open("todo.txt", "w") as f:',
      acceptedAnswers: ["with open", "\"w\"", "write("]
    }
  }
];

let currentLessonIndex = 0;
const quizCompleted = new Set();
const exerciseCompleted = new Set();
const quizAnswers = {};
const exerciseAnswers = {};

const STORAGE_KEY = "python-from-scratch-progress-v2";

const lessonListEl = document.getElementById("lesson-list");
const lessonContentEl = document.getElementById("lesson-content");
const quizFormEl = document.getElementById("quiz-form");
const checkBtn = document.getElementById("check-answer-btn");
const feedbackEl = document.getElementById("quiz-feedback");
const exerciseTitleEl = document.getElementById("exercise-title");
const exerciseInstructionsEl = document.getElementById("exercise-instructions");
const exerciseAnswerEl = document.getElementById("exercise-answer");
const checkExerciseBtn = document.getElementById("check-exercise-btn");
const showHintBtn = document.getElementById("show-hint-btn");
const exerciseHintEl = document.getElementById("exercise-hint");
const exerciseFeedbackEl = document.getElementById("exercise-feedback");
const previewOutputBtn = document.getElementById("preview-output-btn");
const exerciseOutputEl = document.getElementById("exercise-output");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const resetBtn = document.getElementById("reset-btn");
const progressTextEl = document.getElementById("progress-text");
const progressBarEl = document.getElementById("progress-bar");

function normalizeText(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ");
}

function compactText(text) {
  return text.trim().toLowerCase().replace(/\s+/g, "");
}

function textIncludesFlexible(answer, target) {
  return (
    normalizeText(answer).includes(normalizeText(target)) ||
    compactText(answer).includes(compactText(target))
  );
}

function stripWrappingQuotes(value) {
  const trimmed = value.trim();
  const startsSingle = trimmed.startsWith("'");
  const endsSingle = trimmed.endsWith("'");
  const startsDouble = trimmed.startsWith('"');
  const endsDouble = trimmed.endsWith('"');

  if ((startsSingle && endsSingle) || (startsDouble && endsDouble)) {
    return trimmed.slice(1, -1);
  }

  return trimmed;
}

function parsePrintArguments(argsText) {
  return argsText
    .split(",")
    .map((part) => stripWrappingQuotes(part))
    .join(" ");
}

function generateOutputPreview(rawCode) {
  const code = rawCode || "";
  const lines = code.split("\n");
  const outputs = [];

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("print(") || !trimmed.endsWith(")")) {
      return;
    }

    const inner = trimmed.slice(6, -1).trim();
    outputs.push(parsePrintArguments(inner));
  });

  if (outputs.length === 0) {
    return "No output yet. Use print(...) in your answer.";
  }

  return outputs.join("\n");
}

function updateOutputPreview() {
  const lesson = lessons[currentLessonIndex];
  const rawAnswer = exerciseAnswers[lesson.id] || "";
  exerciseOutputEl.textContent = generateOutputPreview(rawAnswer);
}

function hasCompletedLesson(lessonId) {
  return quizCompleted.has(lessonId) && exerciseCompleted.has(lessonId);
}

function saveProgress() {
  const payload = {
    currentLessonIndex,
    quizCompleted: Array.from(quizCompleted),
    exerciseCompleted: Array.from(exerciseCompleted),
    quizAnswers,
    exerciseAnswers
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function loadProgress() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    currentLessonIndex = Math.min(parsed.currentLessonIndex || 0, lessons.length - 1);
    (parsed.quizCompleted || []).forEach((id) => quizCompleted.add(id));
    (parsed.exerciseCompleted || []).forEach((id) => exerciseCompleted.add(id));
    Object.assign(quizAnswers, parsed.quizAnswers || {});
    Object.assign(exerciseAnswers, parsed.exerciseAnswers || {});
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function clearLessonFeedback() {
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  exerciseFeedbackEl.textContent = "";
  exerciseFeedbackEl.className = "feedback";
  exerciseHintEl.textContent = "";
  exerciseOutputEl.textContent = "No output yet. Use print(...) in your answer.";
}

function isQuizAnswerCorrect(lessonId, selectedValue) {
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson) {
    return false;
  }
  return Number(selectedValue) === lesson.quiz.answer;
}

function isExerciseAnswerCorrect(lessonId, rawAnswer) {
  const lesson = lessons.find((item) => item.id === lessonId);
  if (!lesson) {
    return false;
  }
  const answer = normalizeText(rawAnswer || "");
  if (!answer) {
    return false;
  }
  const accepted = lesson.exercise.acceptedAnswers || [];
  const matchMode = lesson.exercise.matchMode || "all";

  if (matchMode === "any") {
    return accepted.some((piece) => textIncludesFlexible(answer, piece));
  }

  return accepted.every((piece) => textIncludesFlexible(answer, piece));
}

function sanitizeLoadedCompletion() {
  quizCompleted.forEach((lessonId) => {
    if (!isQuizAnswerCorrect(lessonId, quizAnswers[lessonId])) {
      quizCompleted.delete(lessonId);
    }
  });

  exerciseCompleted.forEach((lessonId) => {
    if (!isExerciseAnswerCorrect(lessonId, exerciseAnswers[lessonId])) {
      exerciseCompleted.delete(lessonId);
    }
  });
}

function setCurrentLesson(index) {
  if (index < 0 || index >= lessons.length) {
    return;
  }
  currentLessonIndex = index;
  clearLessonFeedback();
  saveProgress();
  renderAll();
}

function renderLessonList() {
  lessonListEl.innerHTML = "";
  lessons.forEach((lesson, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.textContent = lesson.title;
    const classes = [];
    if (index === currentLessonIndex) classes.push("active");
    if (hasCompletedLesson(lesson.id)) classes.push("done");
    btn.className = classes.join(" ");
    btn.addEventListener("click", () => {
      setCurrentLesson(index);
    });
    li.appendChild(btn);
    lessonListEl.appendChild(li);
  });
}

function renderLessonContent() {
  const lesson = lessons[currentLessonIndex];
  lessonContentEl.innerHTML = `<h2>${lesson.title}</h2>${lesson.body}`;
}

function renderQuiz() {
  const lesson = lessons[currentLessonIndex];
  quizFormEl.innerHTML = `<p>${lesson.quiz.question}</p>`;
  const savedAnswer = quizAnswers[lesson.id];

  lesson.quiz.options.forEach((option, i) => {
    const label = document.createElement("label");
    label.className = "quiz-option";
    label.innerHTML = `
      <input type="radio" name="quiz-option" value="${i}" ${savedAnswer === i ? "checked" : ""}>
      ${option}
    `;
    quizFormEl.appendChild(label);
    quizFormEl.appendChild(document.createElement("br"));
  });
}

function renderExercise() {
  const lesson = lessons[currentLessonIndex];
  exerciseTitleEl.textContent = lesson.exercise.title;
  exerciseInstructionsEl.textContent = lesson.exercise.instructions;
  exerciseHintEl.textContent = "";
  exerciseAnswerEl.value = exerciseAnswers[lesson.id] || "";
  updateOutputPreview();
}

function updateProgress() {
  const totalTasks = lessons.length * 2;
  const done = quizCompleted.size + exerciseCompleted.size;
  progressTextEl.textContent = `${done} / ${totalTasks}`;
  const percent = (done / totalTasks) * 100;
  progressBarEl.value = percent;
}

checkBtn.addEventListener("click", () => {
  const lesson = lessons[currentLessonIndex];
  const selected = document.querySelector('input[name="quiz-option"]:checked');

  if (!selected) {
    feedbackEl.textContent = "Select one option first.";
    feedbackEl.className = "feedback bad";
    return;
  }

  const selectedValue = Number(selected.value);
  quizAnswers[lesson.id] = selectedValue;
  if (selectedValue === lesson.quiz.answer) {
    quizCompleted.add(lesson.id);
    feedbackEl.textContent = "Correct! Great job.";
    feedbackEl.className = "feedback ok";
  } else {
    feedbackEl.textContent = "Not yet. Try again!";
    feedbackEl.className = "feedback bad";
  }

  saveProgress();
  updateProgress();
});

checkExerciseBtn.addEventListener("click", () => {
  const lesson = lessons[currentLessonIndex];
  const answer = normalizeText(exerciseAnswerEl.value);
  exerciseAnswers[lesson.id] = exerciseAnswerEl.value;

  if (!answer) {
    exerciseFeedbackEl.textContent = "Write your answer first.";
    exerciseFeedbackEl.className = "feedback bad";
    return;
  }

  const isCorrect = isExerciseAnswerCorrect(lesson.id, exerciseAnswers[lesson.id]);

  if (isCorrect) {
    exerciseCompleted.add(lesson.id);
    exerciseFeedbackEl.textContent = "Nice work. Exercise completed.";
    exerciseFeedbackEl.className = "feedback ok";
  } else {
    exerciseFeedbackEl.textContent = "Good try. Use the hint and adjust your answer.";
    exerciseFeedbackEl.className = "feedback bad";
  }

  saveProgress();
  updateProgress();
});

showHintBtn.addEventListener("click", () => {
  const lesson = lessons[currentLessonIndex];
  exerciseHintEl.textContent = `Hint: ${lesson.exercise.hint}`;
});

previewOutputBtn.addEventListener("click", () => {
  updateOutputPreview();
});

exerciseAnswerEl.addEventListener("input", () => {
  const lesson = lessons[currentLessonIndex];
  exerciseAnswers[lesson.id] = exerciseAnswerEl.value;
  updateOutputPreview();
  saveProgress();
});

quizFormEl.addEventListener("change", () => {
  const lesson = lessons[currentLessonIndex];
  const selected = document.querySelector('input[name="quiz-option"]:checked');
  if (selected) {
    quizAnswers[lesson.id] = Number(selected.value);
    saveProgress();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentLessonIndex > 0) {
    setCurrentLesson(currentLessonIndex - 1);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentLessonIndex < lessons.length - 1) {
    setCurrentLesson(currentLessonIndex + 1);
  }
});

resetBtn.addEventListener("click", () => {
  currentLessonIndex = 0;
  quizCompleted.clear();
  exerciseCompleted.clear();
  Object.keys(quizAnswers).forEach((k) => delete quizAnswers[k]);
  Object.keys(exerciseAnswers).forEach((k) => delete exerciseAnswers[k]);
  localStorage.removeItem(STORAGE_KEY);
  clearLessonFeedback();
  renderAll();
});

function renderAll() {
  renderLessonList();
  renderLessonContent();
  renderQuiz();
  renderExercise();
  updateProgress();
}

loadProgress();
sanitizeLoadedCompletion();
renderAll();
