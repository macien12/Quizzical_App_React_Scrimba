export default function Questions({questions}) {
    const questionElement = questions.map((question, index) => {
    const answers = [...question.incorrect_answers, question.correct_answer]
    const answerBtn = answers.map((answer) => (
      <button key={answer}>{answer}</button>
    ))
        return (
      <section key={question.id}className="questionsEl">
        <p>{question.question}</p>
        <div className="answersEl">
        {answerBtn}
        </div>
      </section>
        )
    })
    return questionElement
    
}


