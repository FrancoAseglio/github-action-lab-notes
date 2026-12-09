window.Quiz.questionData.push({
  "id": "ci-build-lint-test",
  "title": "CI: build, lint and test",
  "short": "CI build, lint and test",
  "description": "Continuous integration with Poetry, Ruff, pytest, and Python package builds.",
  "questions": [
    {
      "type": "mcq",
      "difficulty": "Easy",
      "category": "Dependency Management",
      "source": "gh-action-11-ci-build-lint-test/README.md",
      "prompt": "Why does Lab 11 commit `poetry.lock`?",
      "options": [
        "It records exact resolved dependency versions so local and CI installs are consistent",
        "It configures which Python version GitHub Actions installs",
        "It stores the output of the pytest test run",
        "It contains the GitHub Actions workflow definition"
      ],
      "correct": 0,
      "explanation": "`pyproject.toml` declares dependency requirements, while `poetry.lock` records their exact resolved versions for reproducible installs.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "match",
      "difficulty": "Intermediate",
      "category": "CI Checks",
      "source": ".github/workflows/gh-action-11-ci-build-lint-test.yml",
      "prompt": "Match each Lab 11 command to its purpose:",
      "pairs": [
        {
          "left": "`poetry run ruff check .`",
          "right": "Lint the project"
        },
        {
          "left": "`poetry run ruff format --check .`",
          "right": "Check formatting without modifying files"
        },
        {
          "left": "`poetry run pytest`",
          "right": "Run automated tests"
        },
        {
          "left": "`poetry build`",
          "right": "Build package distributions"
        }
      ],
      "explanation": "The workflow runs separate lint, formatting, test, and package-build checks. The formatting command uses `--check`, so it reports issues without changing files.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "tf",
      "difficulty": "Easy",
      "category": "Formatting",
      "source": "gh-action-11-ci-build-lint-test/README.md",
      "prompt": "The Lab 11 `ruff format --check` command automatically reformats files that don't follow Ruff's rules.",
      "correct": false,
      "explanation": "`--check` only reports files that need formatting. Run `ruff format .` without `--check` to apply formatting.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Workflow Execution",
      "source": ".github/workflows/gh-action-11-ci-build-lint-test.yml",
      "prompt": "What happens if the Lab 11 test step fails?",
      "options": [
        "The job fails, and the later package-build step is skipped by default",
        "The job continues and reports success if linting passed",
        "GitHub Actions retries the failed test step until it passes",
        "Only the test step is marked failed; the job succeeds"
      ],
      "correct": 0,
      "explanation": "Workflow steps run sequentially, and later steps are skipped after a failure unless configured with a condition that allows them to run.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Package Building",
      "source": "gh-action-11-ci-build-lint-test/README.md",
      "prompt": "Which distributions does `poetry build` generate for the Lab 11 project?",
      "options": [
        "A wheel and a source distribution",
        "A Docker image and a container registry manifest",
        "A pytest report and a coverage database",
        "A lockfile and a virtual environment"
      ],
      "correct": 0,
      "explanation": "Poetry builds a wheel (`.whl`) and a source distribution (`.tar.gz`) in the `dist/` directory.",
      "assessmentArea": "fundamentals"
    },
    {
      "type": "mcq",
      "difficulty": "Intermediate",
      "category": "Workflow Triggers",
      "source": ".github/workflows/gh-action-11-ci-build-lint-test.yml",
      "prompt": "When does the Lab 11 workflow run automatically on pushes?",
      "options": [
        "On pushes to `main` that change the lab directory or this workflow file",
        "On every push to any branch, regardless of changed files",
        "Only when a pull request is merged into `main`",
        "Only when manually started with GitHub CLI"
      ],
      "correct": 0,
      "explanation": "The `push` trigger restricts runs to `main` and uses path filters for the Lab 11 directory and its workflow file. Pull requests and manual dispatch are separate triggers.",
      "assessmentArea": "artifact-application"
    },
    {
      "type": "command",
      "difficulty": "Easy",
      "category": "GitHub CLI",
      "source": "gh-action-11-ci-build-lint-test/README.md",
      "prompt": "Write the command that manually starts `gh-action-11-ci-build-lint-test.yml` on `main`.",
      "placeholder": "gh workflow run ...",
      "acceptedAnswers": [
        "gh workflow run gh-action-11-ci-build-lint-test.yml --ref main"
      ],
      "canonicalAnswer": "gh workflow run gh-action-11-ci-build-lint-test.yml --ref main",
      "explanation": "The workflow supports `workflow_dispatch`; `--ref main` selects the branch for the run.",
      "assessmentArea": "repo-recall"
    }
  ]
});
