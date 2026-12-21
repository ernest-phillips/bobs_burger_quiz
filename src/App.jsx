
import './App.css'
import { useState } from 'react'
import STORE from './questions'

function App() {
  const [quizStarted, setQuizStarted] = useState(false)

  const startQuiz = () => {
    setQuizStarted(true)
  }

  if (quizStarted) {
    return (
      <section id="center">
        <h1>Quiz Questions</h1>
        {STORE[0].question}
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
