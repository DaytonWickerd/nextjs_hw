const REPO_URL = 'https://github.com/DaytonWickerd/nextjs_hw';

export default function GithubLink() {
  return (
    <p className="prose">
      For my final project, our team built a geography games website that hosts
      three games in one place: Globle, Map Tap, and a Countries Quiz. The web
      topic we focused on is interactive browser games. Like Wordle, each game
      runs in the browser and gives feedback on every guess, so the project
      shows client-side state, user input handling, and rendering maps and
      countries on the page. The code for this Next.js homework is on GitHub:{' '}
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
        {REPO_URL}
      </a>
      .
    </p>
  );
}
