import React from 'react'
import Start from "./start.jsx"
import Questions from "./questions.jsx"


function App() {




  const [quizStarted, setQuizStarted] = React.useState(false)
  const [questions, setquestions] = React.useState([])

  React.useEffect(function() {
        console.log("Effect ran")
  fetch('https://opentdb.com/api.php?amount=5&type=multiple')
  .then(res => res.json())
  .then(data => setquestions(
    data.results.map(question => ({
        ...question,
        id: crypto.randomUUID(),
        selectedAnswer: null
    }))
))
  }, [])


  function quizState() {
    setQuizStarted (prev => !prev)
  }
  

    return (
    quizStarted
        ? <Questions questions={questions}/>
        : <Start functionStart={quizState} />
)
}

export default App
