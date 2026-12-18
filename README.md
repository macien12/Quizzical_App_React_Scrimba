# Quizzical

I built Quizzical as part of the Scrimba React course. The app fetches five multiple-choice questions from the Open Trivia Database. You can select answers, check your score, and play again with a fresh set of questions.

## What I learned

- **Structuring a React app.** I split the start screen and quiz into separate components. I kept shared state in `App` and passed data and event handlers down as props.
- **Managing state with `useState`.** I tracked whether the quiz had started, which answers were selected, and whether the quiz was finished. I used `map` and the spread operator to update one answer without mutating the existing state.
- **Fetching and preparing API data.** I used `useEffect` to fetch questions when the app mounts and reused the same fetch function for replay. I decoded HTML entities with `he` so question and answer text would display correctly.
- **Rendering lists and updating the UI.** I used `map` to render questions and answer buttons with React keys. I used conditional rendering to show the start screen or quiz and display the score after submission. I used `clsx` to style answers based on the selection and result.
- **Deriving the score from state.** I counted correct answers with `filter` using the existing question state. After submission, I disabled the answer buttons so the score stayed fixed until the next round.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The quiz needs an internet connection to fetch questions.
