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
  .then(data => setquestions(data.results))
  }, [])

  console.log(questions)
  

  return (
    <>
      <Start />
      <Questions />
    </>
  )
}

export default App
