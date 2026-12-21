
import './App.css'
import { useState } from 'react'
import STORE from './questions'

function App() {
  const [quizStarted, setQuizStarted] = useState(false)

  const startQuiz = () => {
    setQuizStarted(true)
  }

  const [questionIndex, setQuestionIndex] = useState(0);

  if (quizStarted) {
    const currentQuestion = STORE[questionIndex]

    return (
      <section id="center">
        <h1>Quiz Questions</h1>
        <div>
          <h2>{currentQuestion.question}</h2>
          <ul>
            {currentQuestion.answers.map((answer) => (
              <button
                key={answer}
                onClick={() => {
                  if (answer === currentQuestion.rightAnswer) {
                    alert('Correct!')
                  } else {
                    alert('Incorrect!')
                  }
                  setQuestionIndex(questionIndex + 1)
                }}
              >
                {answer}
              </button>
            ))}
          </ul>
        </div>
      </section>
    )
  }

  return (
    <>
      <section id="center">
        <h1>Bob's Burgers Quiz</h1>
        <p>Welcome to the quiz!</p>
        <button onClick={startQuiz}>Start Quiz</button>
      </section>
    </>
  )
}

export default App
