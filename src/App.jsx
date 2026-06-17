import './App.css'
import ExerciseRenderer from './ExerciseRenderer'
import FinalTest from './FinalTest'

const firstExercise = {
  id: 'mc-1',
  type: 'multiple-choice',
  question: 'Which elements usually make a prompt more effective?',
  options: ['Role', 'Context', 'Random words', 'Answer format'],
  correctAnswers: ['Role', 'Context', 'Answer format'],
  multiple: true,
  explanation:
    'A strong prompt usually includes a role, context, a clear task, constraints, and the desired answer format.',
  points: 1,
}

const secondExercise = {
  id: 'tf-1',
  type: 'true-false',
  question: 'A good prompt should always be as short as possible.',
  correctAnswer: false,
  explanation:
    'A prompt should be clear and specific. Sometimes a short prompt is enough, but often the AI needs role, context, constraints, and format to give a better answer.',
  points: 1,
}

const thirdExercise = {
  id: 'blank-1',
  type: 'fill-the-blank',
  question:
    'Complete the sentence: A strong prompt should include the desired answer ______.',
  acceptedAnswers: ['format'],
  explanation:
    'The answer format tells AI how the result should look: a list, table, checklist, paragraph, JSON, plan, or another structure.',
  points: 1,
}

const fourthExercise = {
  id: 'match-1',
  type: 'match-pairs',
  question: 'Match each prompt element with its meaning.',
  pairs: [
    {
      left: 'Role',
      right: 'Who the AI should act as',
    },
    {
      left: 'Context',
      right: 'Background information for the task',
    },
    {
      left: 'Task',
      right: 'What the AI needs to do',
    },
    {
      left: 'Format',
      right: 'How the answer should be structured',
    },
  ],
  definitions: [
    'How the answer should be structured',
    'What the AI needs to do',
    'Who the AI should act as',
    'Background information for the task',
  ],
  explanation:
    'A good prompt is easier to understand when it clearly separates role, context, task, and format.',
  points: 1,
}

const fifthExercise = {
  id: 'order-1',
  type: 'order-steps',
  question: 'Put the prompt-building steps in the correct order.',
  steps: [
    'Ask for the final answer format',
    'Give background context',
    'Define the AI role',
    'State the task clearly',
  ],
  correctOrder: [
    'Define the AI role',
    'Give background context',
    'State the task clearly',
    'Ask for the final answer format',
  ],
  explanation:
    'A clear prompt often starts with the role, then gives context, then states the task, and finally describes the desired format.',
  points: 1,
}

const sixthExercise = {
  id: 'custom-1',
  type: 'prompt-checklist',
  question: 'Analyze this weak prompt.',
  promptText: 'Write a post about AI.',
  options: ['Role', 'Audience', 'Context', 'Task', 'Tone', 'Answer format'],
  missingElements: ['Role', 'Audience', 'Context', 'Tone', 'Answer format'],
  explanation:
    'The prompt has a basic task, but it does not say who the AI should act as, who the post is for, what context to use, what tone to follow, or what format the answer should have.',
  points: 1,
}

const seventhExercise = {
  id: 'tf-2',
  type: 'true-false',
  question: 'AI can sound confident even when the answer is wrong.',
  correctAnswer: true,
  explanation:
    'This is one of the main risks of working with AI. A model can generate a fluent and confident answer even when it contains false information.',
  points: 1,
}

const eighthExercise = {
  id: 'mc-2',
  type: 'multiple-choice',
  question: 'Which actions can reduce the risk of hallucinations?',
  options: [
    'Ask for sources',
    'Give clear context',
    'Ask AI to guess',
    'Request uncertainty notes',
  ],
  correctAnswers: ['Ask for sources', 'Give clear context', 'Request uncertainty notes'],
  multiple: true,
  explanation:
    'Clear context, source requests, and asking the model to mention uncertainty can reduce the risk of hallucinations, although they cannot remove it completely.',
  points: 1,
}

const ninthExercise = {
  id: 'blank-2',
  type: 'fill-the-blank',
  question:
    'Complete the sentence: A false but confident AI answer is often called a ______.',
  acceptedAnswers: ['hallucination'],
  explanation:
    'A hallucination is when AI generates information that sounds plausible but is false, unsupported, or invented.',
  points: 1,
}

const tenthExercise = {
  id: 'match-2',
  type: 'match-pairs',
  question: 'Match each AI concept with its simple meaning.',
  pairs: [
    {
      left: 'Token',
      right: 'A small unit of text processed by the model',
    },
    {
      left: 'Context limit',
      right: 'The maximum amount of text the model can consider',
    },
    {
      left: 'Sensitive data',
      right: 'Private information that should be protected',
    },
    {
      left: 'Hallucination',
      right: 'A confident but false AI-generated answer',
    },
  ],
  definitions: [
    'Private information that should be protected',
    'A confident but false AI-generated answer',
    'The maximum amount of text the model can consider',
    'A small unit of text processed by the model',
  ],
  explanation:
    'These concepts help users understand both the technical and safety limits of AI systems.',
  points: 1,
}

const eleventhExercise = {
  id: 'order-2',
  type: 'order-steps',
  question: 'Put the safe AI workflow in the correct order.',
  steps: [
    'Check the answer for mistakes',
    'Remove private information',
    'Write a clear prompt',
    'Use the answer carefully',
  ],
  correctOrder: [
    'Remove private information',
    'Write a clear prompt',
    'Check the answer for mistakes',
    'Use the answer carefully',
  ],
  explanation:
    'A safe workflow starts with protecting private data, then writing a clear prompt, checking the answer, and only then using it.',
  points: 1,
}

const finalTestQuestions = [
  firstExercise,
  secondExercise,
  thirdExercise,
  fourthExercise,
  fifthExercise,
  sixthExercise,
  seventhExercise,
  eighthExercise,
  ninthExercise,
  tenthExercise,
]
function App() {
  const scrollToArticle = () => {
    document.getElementById('articles-section').scrollIntoView({
      behavior: 'smooth',
    })
  }

  const scrollToTest = () => {
    document.getElementById('final-test').scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <div className="app">
      <header className="hero">
        <p className="badge">Prompt Engineering Academy</p>
        <h1>Learn Prompt Engineering by Practice</h1>
        <p className="subtitle">
          Read short lessons, answer interactive questions, and train yourself
          to write better prompts for AI.
        </p>

        <div className="heroActions">
          <button onClick={scrollToArticle}>Start learning</button>
          <button className="secondary" onClick={scrollToTest}>
  Take final test
</button>
        </div>
      </header>

      <main className="content">
        <section className="card">
          <h2>Articles</h2>
          <p>
            The portal contains learning articles about LLMs, hallucinations,
            tokens, prompt structure, and AI safety.
          </p>
        </section>

        <section className="card">
          <h2>Interactive exercises</h2>
          <p>
            Each article contains small tasks: multiple choice, true or false,
            fill the blank, matching pairs, and ordering steps.
          </p>
        </section>

        <section className="card">
          <h2>Final test</h2>
          <p>
            A separate test mode will count points, show progress, and give a
            final result with recommendations.
          </p>
        </section>
      </main>

      <div className="articlesWrapper" id="articles-section">
        <section className="article">
          <p className="badge dark">Article 1</p>
          <h2>Structure of an Effective Prompt</h2>

          <p>
            A prompt is not just a question. It is an instruction that helps AI
            understand what role it should take, what context it should use, what
            task it should complete, and what format the answer should have.
          </p>

          <p>
            Weak prompt: “Write about AI.” This is too broad. The AI does not know
            the audience, style, length, or purpose.
          </p>

          <p>
            Strong prompt: “Act as a beginner-friendly teacher. Explain what AI
            hallucinations are in simple language. Give three examples and a short
            checklist.”
          </p>

          <ExerciseRenderer exercise={firstExercise} mode="inline" />

          <p>
            Another common mistake is trying to make every prompt extremely short.
            Short prompts can work for simple tasks, but complex tasks usually need
            more context and clearer instructions.
          </p>

          <ExerciseRenderer exercise={secondExercise} mode="inline" />

          <p>
            The answer format is especially important. Without it, AI may give a
            long paragraph when you actually need a table, checklist, or
            step-by-step plan.
          </p>

          <ExerciseRenderer exercise={thirdExercise} mode="inline" />

          <p>
            To build better prompts, it helps to understand the function of each
            element. Role, context, task, and format each solve a different problem.
          </p>

          <ExerciseRenderer exercise={fourthExercise} mode="inline" />

          <p>
            The order of prompt elements also matters. A logical structure makes
            the instruction easier for AI to follow.
          </p>

          <ExerciseRenderer exercise={fifthExercise} mode="inline" />

          <p>
            Finally, it is useful to analyze weak prompts and understand what is
            missing. This custom exercise checks whether the learner can recognize
            incomplete prompt structure.
          </p>

          <ExerciseRenderer exercise={sixthExercise} mode="inline" />
        </section>

        <section className="article">
          <p className="badge dark">Article 2</p>
          <h2>Hallucinations: When AI Sounds Right but Is Wrong</h2>

          <p>
            AI models generate text by predicting what is likely to come next.
            They do not check facts in the same way a human expert or a search
            engine might. This means they can sometimes create answers that sound
            fluent, logical, and confident, but are still false.
          </p>

          <p>
            This problem is often called a hallucination. A hallucination can be
            an invented source, a wrong date, a fake quote, an incorrect
            explanation, or a confident answer to a question where the model does
            not actually have enough information.
          </p>

          <ExerciseRenderer exercise={seventhExercise} mode="inline" />

          <p>
            A good prompt can reduce the risk. You can give context, ask the model
            to separate facts from assumptions, request sources, or ask it to say
            when it is uncertain. But even then, important answers should be
            checked.
          </p>

          <ExerciseRenderer exercise={eighthExercise} mode="inline" />

          <p>
            The most dangerous hallucinations are not always obvious. They may be
            written in a professional tone and look trustworthy. That is why prompt
            engineering also includes critical thinking.
          </p>

          <ExerciseRenderer exercise={ninthExercise} mode="inline" />
        </section>

        <section className="article">
          <p className="badge dark">Article 3</p>
          <h2>Tokens, Context Limits, and AI Safety</h2>

          <p>
            AI models process text in small units called tokens. A token can be a
            word, part of a word, punctuation mark, or symbol. The model reads and
            generates text through these units.
          </p>

          <p>
            Every model also has a context limit. This is the maximum amount of
            text it can consider at one time. If the conversation becomes too long,
            older details may become less reliable or may fall outside the useful
            context.
          </p>

          <ExerciseRenderer exercise={tenthExercise} mode="inline" />

          <p>
            Safety is another important part of working with AI. You should avoid
            sharing passwords, private documents, financial details, medical
            records, or other sensitive information unless you fully understand how
            the tool handles data.
          </p>

          <p>
            A safe workflow is simple: remove private information, write a clear
            prompt, check the answer, and only then use it. AI can be useful, but
            the user is still responsible for verifying important results.
          </p>

          <ExerciseRenderer exercise={eleventhExercise} mode="inline" />
        </section>
      </div>
      
      <FinalTest questions={finalTestQuestions} />
    </div>
  )
}

export default App