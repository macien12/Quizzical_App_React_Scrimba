import React from 'react'
import Start from "./start.jsx"
import Questions from "./questions.jsx"
import { decode } from "he"


function App() {



  // State Values
  const [quizStarted, setQuizStarted] = React.useState(false)
  const [questions, setquestions] = React.useState([])


  // Derived values
  // const isCorrect = question.selectedAnswer === question.correct_answer


  React.useEffect(function() {
  fetch('https://opentdb.com/api.php?amount=5&type=multiple')
  .then(res => res.json())
  .then(data => setquestions(
    data.results.map(question => ({
        ...question,
        id: crypto.randomUUID(),
        selectedAnswer: null,
        question: decode(question.question),
        correct_answer: decode(question.correct_answer),
        incorrect_answers: question.incorrect_answers.map(answer => decode(answer))
    }))
))
  }, [])


  function quizState() {
    setQuizStarted (prev => !prev)
  }

  function selectAnswer(id, answer) {
    setquestions(prevQuestions => prevQuestions.map(item => 
      item.id === id ?
       {...item, selectedAnswer: answer} : item
    ))
  }
  


    return (
    quizStarted
        ? <Questions questions={questions} selectAnswer={selectAnswer}/>
        : <Start functionStart={quizState} />
)
}

export default App
