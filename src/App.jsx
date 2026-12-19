import React from 'react'
import Start from "./start.jsx"
import Questions from "./questions.jsx"
import { decode } from "he"

function App() {

  // State Values
  const [quizStarted, setQuizStarted] = React.useState(false)
  const [questions, setquestions] = React.useState([])
  const [quizFinished, setQuizFinished] = React.useState(false)

  // Deprived Values
  const score = questions.filter(question => 
    question.selectedAnswer === question.correct_answer
  ).length

function fetchQuestions() {
    return fetch("https://opentdb.com/api.php?amount=5&type=multiple")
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
}


React.useEffect(() => {
    fetchQuestions()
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

  function checkAnswers() {
    setQuizFinished(true)
  }

  async function startNewGame() {
    setQuizFinished(false)
    fetchQuestions()
}
  
    return (
    quizStarted
        ? <Questions 
        questions= {questions} 
        selectAnswer= {selectAnswer}
        checkAnswers = {checkAnswers}
        quizFinished = {quizFinished}
        score = {score}
        startNewGame = {startNewGame}
        />
        : <Start functionStart={quizState} />
)
}

export default App
