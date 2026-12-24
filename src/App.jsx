
import './App.css'
import { useState } from 'react'
import Question from './components/Question'


function App() {
  const [quizStarted, setQuizStarted] = useState(false)

  const startQuiz = () => {
    setQuizStarted(true)
  }

  const [questionIndex, setQuestionIndex] = useState(0);

  if (quizStarted) {
    return (
      <section id="center">
        //return Questions 
         <Question 
          questionIndex={questionIndex}
          setQuestionIndex={setQuestionIndex}
         />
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
