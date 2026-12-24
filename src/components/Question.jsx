import STORE from './src/questions.js'

import Question from './components/Question'

function SetQuestion({ questionIndex, setQuestionIndex }) {
  const currentQuestion = STORE[questionIndex]

  return (
    <section id="center">
      <h1>Quiz Questions</h1>
      <div>
        <h2>{currentQuestion.question}</h2>
        <ul>
          {currentQuestion.answers.map((answer) => (
            <li key={answer}>{answer}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default SetQuestion