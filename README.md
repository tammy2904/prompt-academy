# Prompt Engineering Academy

Prompt Engineering Academy is an educational portal for learning prompt engineering through practice.

The main idea of the project is to combine theory and interactive exercises. A user reads a short explanation and immediately checks understanding through a practical task.

## Features

The project includes:

* 3 educational articles
* interactive exercises inside articles
* final test with 10 questions
* progress bar
* score counting
* final result with recommendations
* reusable exercise components
* inline mode and test mode
* one custom exercise component

## Technologies

The project was built with:

* React
* Vite
* JavaScript
* CSS

React was chosen because the assignment is focused on reusable components. Vite was chosen because it is simple, fast, and convenient for a small educational project.

## Exercise components

The project includes 6 exercise types.

### 1. MultipleChoice

The user chooses one or several correct answers.

The component shows selected answers, correct answers, wrong answers, and explanation after checking.

### 2. TrueFalse

The user chooses whether a statement is true or false.

The component shows whether the selected answer is correct and gives an explanation.

### 3. FillTheBlank

The user types a missing word into an input field.

The answer check is case-insensitive.

### 4. MatchPairs

The user matches terms with definitions.

In this project it is implemented with dropdown lists instead of drag-and-drop. It supports partial correctness, for example “3 of 4 pairs matched correctly”.

### 5. OrderSteps

The user puts steps in the correct order.

Instead of drag-and-drop, the component uses up and down buttons. It also supports partial correctness.

### 6. PromptChecklist

This is a custom component created for this project.

The user sees a weak prompt and selects which important prompt elements are missing.

Example weak prompt:

```text
Write a post about AI.
```

The user should identify that the prompt is missing role, audience, context, tone, and answer format.

## Component architecture

All exercises are rendered through one central component:

```text
ExerciseRenderer.jsx
```

It receives an exercise object and checks its type.

Example:

```js
{
  id: 'mc-1',
  type: 'multiple-choice',
  question: 'Which elements usually make a prompt more effective?',
  options: ['Role', 'Context', 'Random words', 'Answer format'],
  correctAnswers: ['Role', 'Context', 'Answer format'],
  multiple: true,
  explanation: 'A strong prompt usually includes role, context, task, and format.',
  points: 1
}
```

Depending on the `type`, `ExerciseRenderer` renders the correct component:

* `multiple-choice` → MultipleChoice
* `true-false` → TrueFalse
* `fill-the-blank` → FillTheBlank
* `match-pairs` → MatchPairs
* `order-steps` → OrderSteps
* `prompt-checklist` → PromptChecklist

This makes the system reusable and easier to expand.

## Two modes

The same exercise components work in two modes.

### Inline mode

Inline mode is used inside articles.

In this mode:

* each exercise works independently
* there is no global score
* the user gets immediate feedback
* the user continues reading the article

Example:

```jsx
<ExerciseRenderer exercise={firstExercise} mode="inline" />
```

### Test mode

Test mode is used in the final test.

In this mode:

* every component sends its result to the parent test component
* the final test counts progress
* the final test counts score
* the user sees a final result after answering all questions

Example:

```jsx
<ExerciseRenderer
  exercise={question}
  mode="test"
  onAnswer={handleAnswer}
/>
```

## Articles

The portal contains 3 articles.

### Article 1: Structure of an Effective Prompt

This article explains role, context, task, format, and common prompt mistakes.

### Article 2: Hallucinations

This article explains that AI can generate confident but false answers and how to reduce this risk.

### Article 3: Tokens, Context Limits, and AI Safety

This article explains tokens, context limits, and safe AI usage.

## Final test

The final test includes 10 questions of different types.

It shows:

* current progress
* current score
* progress bar
* final result
* recommendation based on score

The final test reuses the same exercise components as the article exercises, but in test mode.

## How to run locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local link in the browser:

```text
http://localhost:5173/
```

## How to build the project

Run:

```bash
npm run build
```

## How to try the project

1. Open the main page.
2. Click “Start learning”.
3. Read the articles and complete the inline exercises.
4. Click “Take final test”.
5. Answer all 10 questions.
6. Check the final score and recommendation.

## Possible improvements

Possible future improvements:

* add routing between articles
* save progress in local storage
* add drag-and-drop for matching and ordering tasks
* add more advanced case studies
* add real AI prompt evaluation
* improve mobile layout
* add dark mode
