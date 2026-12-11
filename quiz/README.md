# GitHub Actions Lab Quiz

An interactive quiz for the labs in this repository: true/false,
multiple choice, matching, GitHub CLI commands, workflow authoring, and a
searchable study mode. Plain HTML, CSS and JavaScript. **No build step or npm
install.**

## Run it

Open [`index.html`](index.html) directly in a browser. The quiz and its question
data use classic JavaScript files, so no local server or package installation
is needed. It also works on GitHub Pages when published with the repository.

An internet connection is only needed for the Google Fonts; the page falls back
to system fonts when offline.

## Topics

The quiz currently covers Labs 0–13:

1. GitHub Actions fundamentals (Lab 0)
2. Events and triggers (Lab 1)
3. Variables and contexts (Lab 2)
4. Jobs and dependencies (Lab 3)
5. Workflow artifacts (Lab 4)
6. Dependency caching (Lab 5)
7. Matrix builds (Lab 6)
8. Reusable workflows (Lab 7)
9. Custom actions (Lab 8)
10. Conditional execution (Lab 9)
11. Docker containers, job environments and service networking (Lab 10)
12. Continuous Integration with Poetry, Ruff, pytest and package builds (Lab 11)
13. Workflow permissions, repository secrets, least privilege, script injection and action pinning (Lab 12)
14. Continuous Deployment with GitHub Environments, artifact promotion and deployment concurrency (Lab 13)

Every run shows the questions in a new random order, and shuffles the
multiple-choice answers and the matching pairs, so you learn the content
rather than the positions.

Choose **Browse Question Index** to search and filter the questions by topic
or knowledge type. Answers and explanations stay hidden until opened.

On the start screen, select the difficulty levels and lab topics to include.
During an active quiz, use the top-left icon to return home; you'll be asked to
confirm before your progress is discarded.

## Add questions

Add a question object to an existing module in `js/questions/`. The question
data is loaded by the script tags near the end of `index.html`.

| Field | Types | Notes |
|---|---|---|
| `type` | all | `tf`, `mcq`, `match`, `command`, `artifact` |
| `difficulty` | all | `Easy`, `Intermediate`, `Advanced` |
| `assessmentArea` | all | `fundamentals`, `artifact-application`, or `repo-recall` |
| `prompt`, `explanation` | all | Required |
| `source` | all | Optional repository-relative path; shown as a GitHub link in review |
| `correct` | `tf`, `mcq` | Boolean, or the zero-based correct option index |
| `options` | `mcq` | 2–9 answer strings |
| `pairs` | `match` | 2–6 `{ "left", "right" }` pairs |
| `acceptedAnswers`, `canonicalAnswer` | `command` | Accepted command spellings and the displayed canonical answer |
| `checks`, `canonicalAnswer` | `artifact` | 3–12 rubric checks and a complete example workflow |

Malformed questions are skipped and listed in a warning on the start screen.
JavaScript syntax errors appear in the browser console.

## Question-writing notes

- Base questions on the actual workflow files and lab instructions, and set
  `source` to the relevant repository path.
- Use `fundamentals` for transferable GitHub Actions concepts,
  `artifact-application` for workflow YAML interpretation or authoring, and
  `repo-recall` for this repository's names and procedures.
- For commands, include reasonable equivalent spellings in `acceptedAnswers`.
- Explain why an answer is correct; explanations are shown after answering and
  in the review and study screens.
- Artifact checks are pattern-based, not a YAML parser. Provide a complete
  model workflow, and avoid treating formatting differences as correctness.

## Structure

```text
quiz/
├── index.html
├── README.md
├── css/                    # theme and screen styles
└── js/
    ├── questions/          # bundled question data
    ├── answers/            # renderers for each question type
    ├── data/               # question validation and loading
    └── screens/            # start, quiz, study and results screens
```
