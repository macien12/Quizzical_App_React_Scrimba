import Start from "./start.jsx"
import Questions from "./questions.jsx"

function App() {

  fetch('https://opentdb.com/api.php?amount=5&type=boolean')
  .then(res => res.json())
  .then(data => console.log(data))

  return (
    <>
      <Start />
      <Questions />
    </>
  )
}

export default App
