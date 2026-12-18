import { clsx } from "clsx"

export default function Questions({questions, selectAnswer, checkAnswers, quizFinished, score, startNewGame}) {

    const questionElement = questions.map((question, index) => {

    const answers = [...question.incorrect_answers, question.correct_answer]

const answerBtn = answers.map(answer => {
    const isSelected = question.selectedAnswer === answer
    const isCorrect = question.correct_answer === answer
    
    const className = clsx({
      selected: !quizFinished && isSelected,
      correct: quizFinished && isCorrect,
      wrong: quizFinished && isSelected && !isCorrect,
      unselected: quizFinished && !isSelected && !isCorrect
    })

    return (
        <button
            key={answer}
            className={className}
            onClick={() => selectAnswer(question.id, answer)}
            disabled={quizFinished}
            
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
        {quizFinished ? (
          <div className="results">
            <p>You scored {score}/{questions.length} correct answers</p>
            <button className="checkAnswers" onClick={startNewGame}>Play again</button>
          </div>
        ) : (
          <button className="checkAnswers" onClick={checkAnswers}>Check answers</button>
        )}
        
    </main>
)
    
}


