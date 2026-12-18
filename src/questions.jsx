export default function Questions({questions}) {
    const questionElement = questions.map((question, index) => {
    const answers = [...question.incorrect_answers, question.correct_answers]
    const answerBtn = answers.map((answer) => (
      <button key={answer}>{answer}</button>
    ))
        return (
      <section className="questionsEl">
        <p key={index}>{question.question}</p>
        <div className="answersEl">
        <button>{answerBtn}</button>
        <button>{answerBtn}</button>
        <button>{answerBtn}</button>
        <button>{answerBtn}</button>
        </div>
      </section>
        )
    })
}


