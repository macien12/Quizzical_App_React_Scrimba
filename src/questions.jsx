export default function Questions({questions, selectAnswer, checkAnswers}) {

    
    const questionElement = questions.map((question, index) => {

    const answers = [...question.incorrect_answers, question.correct_answer]

const answerBtn = answers.map(answer => {
    const isSelected = question.selectedAnswer === answer

    return (
        <button
            key={answer}
            className={isSelected ? "selected" : ""}
            onClick={() => selectAnswer(question.id, answer)}
        >
            {answer}
        </button>
    )
})
        return (
      <section key={question.id}className="questionsEl">
        <p>{question.question}</p>
        <div className="answersEl">
        {answerBtn}
        </div>
      </section>
        )
    })
    return (
    <main className="quizEl">
        {questionElement}
        <button className="checkAnswers" onClick={checkAnswers}>Check answers</button>
    </main>
)
    
}


